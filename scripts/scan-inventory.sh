#!/bin/sh
# scan-inventory.sh DIR prints one tab separated line per top level
# declaration of the .cx files in DIR, for the rule scans in scan.sh.
# Columns: kind file line name lines params globals writes calls flags
#   kind     func, type, var or const
#   lines    length of the declaration in lines
#   params   the parameter list of a func, spaces as _
#   globals  the names in its global statements, comma separated
#   writes   globals it assigns to (name = , name.x = , name[i] = , name++),
#            for the state the field (survivalState.area.zombies)
#   calls    the functions it calls, comma separated, repeats kept
#   flags    gl (calls gl.), print (calls printf or *.print), strparam,
#            ptrparam, localstruct (declares a local of a struct type),
#            strformat (formats a str with %s)
set -eu
dir=${1:-.}
cd "$dir"
types=$(awk '/^type [A-Za-z0-9_]+ struct/ {printf "%s%s", sep, $2; sep="|"}' *.cx)
awk -v types="$types" '
function flush() {
	if (kind == "") return
	printf "%s\t%s\t%d\t%s\t%d\t%s\t%s\t%s\t%s\t%s\n", kind, file, start, name, end - start + 1, params, globals, writes, calls, flags
	kind = ""
}
function add(list, x) { return list == "" ? x : list "," x }
BEGIN { n = split(types, t, "|"); for (i = 1; i <= n; i++) structType[t[i]] = 1 }
FNR == 1 { flush(); file = FILENAME; inparen = 0 }
inparen { if ($0 ~ /^\)/) { inparen = 0 } else if ($1 != "" && $1 !~ /^\/\//) { flush(); kind = pk; start = end = FNR; name = $1; params = globals = writes = calls = flags = ""; flush() } ; next }
/^(const|var) \(/ { flush(); pk = $1; inparen = 1; next }
/^func / {
	flush(); kind = "func"; start = FNR; end = FNR
	s = $0; sub(/^func[ \t]+/, "", s); name = s; sub(/\(.*/, "", name)
	p = s; sub(/^[A-Za-z0-9_]+\(/, "", p); sub(/\).*/, "", p); gsub(/ /, "_", p); params = p
	globals = writes = calls = flags = ""
	if (p ~ /(^|_)str(,|$)/ || p ~ /_\[[0-9]*\]str/) flags = add(flags, "strparam")
	if (p ~ /\*/) flags = add(flags, "ptrparam")
	infunc = 1; delete g; next
}
# the inside of a raw string (a shader source) is text, not code
inraw { if (kind != "") end = FNR; if (index($0, "`")) inraw = 0; next }
infunc && gsub(/`/, "`") % 2 == 1 { inraw = 1 }
/^(type|var|const) / { flush(); kind = $1; start = end = FNR; name = $2; params = globals = writes = calls = flags = ""; infunc = 0; next }
/^}/ { if (kind != "") { end = FNR }; if (infunc) { flush(); infunc = 0 }; next }
/^\t*\/\// { if (kind != "") end = FNR; next }
{
	if (kind != "") end = FNR
	if (!infunc) next
	line = $0; sub(/\/\/.*/, "", line)
	# a name from another package of the game counts as the name itself
	pl = ""
	while (match(line, /(^|[^A-Za-z0-9_.])(state|math|render|world|player|item|radio|vehicle|npc|combat|invasion|site)\.[A-Za-z_]/)) {
		hit = substr(line, RSTART, RLENGTH); lead = (hit ~ /^[a-z]/) ? "" : substr(hit, 1, 1)
		pl = pl substr(line, 1, RSTART - 1) lead; line = substr(line, RSTART + RLENGTH - 1)
	}
	line = pl line
	if (line ~ /^[ \t]*global /) {
		gl = line; sub(/^[ \t]*global[ \t]+/, "", gl); gsub(/[ \t]/, "", gl)
		m = split(gl, gs, ","); for (i = 1; i <= m; i++) { g[gs[i]] = 1; globals = add(globals, gs[i]) }
		next
	}
	if (line ~ /(^|[^A-Za-z0-9_.])gl\./) { if (flags !~ /gl/) flags = add(flags, "gl") }
	if (line ~ /printf\(|[a-z0-9]+\.print\(/) { if (flags !~ /print/) flags = add(flags, "print") }
	if (line ~ /%s/ && flags !~ /strformat/) flags = add(flags, "strformat")
	if (match(line, /^[ \t]*var [A-Za-z0-9_]+ [A-Za-z0-9_]+/)) { split(substr(line, RSTART, RLENGTH), vv, " "); if (vv[3] in structType && flags !~ /localstruct/) flags = add(flags, "localstruct") }
	# assignment targets: the leading identifier of a statement that assigns
	if (match(line, /^[ \t]*[A-Za-z_][A-Za-z0-9_]*([.\[][^=]*)?[ \t]*([-+*\/]?=[^=]|\+\+|--)/)) {
		tgt = substr(line, RSTART, RLENGTH); sub(/^[ \t]*/, "", tgt); full = tgt; sub(/[^A-Za-z0-9_].*/, "", tgt)
		# a write to the state names the field it writes
		if (tgt == "survivalState" && match(full, /^survivalState\.[a-z]+\.[A-Za-z0-9_]+/)) tgt = substr(full, RSTART, RLENGTH)
		if ((tgt in g || tgt ~ /^survivalState\./) && ("," writes ",") !~ ("," tgt ",")) writes = add(writes, tgt)
	}
	rest = line
	while (match(rest, /[A-Za-z_][A-Za-z0-9_.]*\(/)) {
		c = substr(rest, RSTART, RLENGTH - 1); rest = substr(rest, RSTART + RLENGTH)
		if (c !~ /\./ && c !~ /^(if|for|len|append|printf|sprintf|return|func)$/) calls = add(calls, c)
	}
}
END { flush() }
' *.cx

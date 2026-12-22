#!/bin/sh
# split.sh DIR splits the .cx files of DIR into one declaration per file
# (R02), named SS-FF-survival[.<system>[.<object>]].<Name>.cx (R03, R18,
# docs/rules/NAMING.md), and rewrites DIR/files.txt. A const group (the
# R02 key, the name less its last word) stays one file. SS is the system
# number of NAMING.md. FF orders a system's files: constants, types,
# globals, then functions with every callee before its callers. FF has
# three digits in a system of more than 99 files. Names inside the files
# do not change. The old task comments are dropped; sweep.sh puts them
# back. Message 6886.
set -eu
dir=$1
root=$(cd "$(dirname "$0")/.." && pwd)
cd "$dir"
ls *.cx | grep -Eq '^[0-9]{2}-' && { echo "split.sh: $dir is already split" >&2; exit 1; }
systemOf=$(sed -n "/^systems_awk='/,/^'/p" "$root/scripts/scan.sh" | sed '1s/^systems_awk=.//; $d')
out=$(mktemp -d)
awk "$systemOf"'
BEGIN {
	split("math input render world player item radio vehicle npc combat invasion site survival", sl, " ")
	for (i in sl) sysnum[sl[i]] = i
}
function depthOf(s,   t, o, c) {
	t = s; gsub(/"([^"\\]|\\.)*"/, "", t); sub(/\/\/.*/, "", t)
	o = gsub(/[({[]/, "", t); c = gsub(/[)}\]]/, "", t)
	return o - c
}
function ticks(s,   t) { t = s; return gsub(/`/, "", t) }
function trimBlank(s) { sub(/^\n+/, "", s); sub(/\n+$/, "", s); return s }
function finish(   key, g) {
	n++
	src[n] = file; sys[n] = fsys; obj[n] = fobj; kind[n] = dkind; name[n] = dname
	text[n] = trimBlank(dtext); order[n] = n
	if (dkind == "const") {
		key = dname; sub(/[A-Z][a-z0-9]*$/, "", key)
		g = file SUBSEP key
		if (g in group) { text[group[g]] = text[group[g]] "\n" text[n]; n--; return }
		group[g] = n; ckey[n] = (key == "" ? dname : key)
	}
	last = n
}
FNR == 1 {
	if (inraw || depth || indecl) { print "split.sh: unclosed declaration before " FILENAME > "/dev/stderr"; exit 1 }
	if (buf ~ /[^\n]/ && last) text[last] = text[last] "\n\n" trimBlank(buf)
	file = FILENAME; base = file; sub(/\.cx$/, "", base)
	fsys = systemOf(file); fobj = (base == fsys || fsys == "survival") ? "" : base
	buf = ""; last = 0
}
!indecl && /^(package|import) / { next }
!indecl && /^\/\/ task [0-9][0-9][0-9][0-9][0-9] R[0-9]/ { next }
!indecl && /^(func|type|var|const) / {
	dkind = $1; dname = $2; sub(/\(.*/, "", dname)
	dtext = buf $0; buf = ""; indecl = 1
	depth = depthOf($0); inraw = ticks($0) % 2
	if ((dkind == "var" || dkind == "const") && depth == 0 && !inraw) { indecl = 0; finish() }
	else if ((dkind == "func" || dkind == "type") && $0 ~ /}[ \t]*$/ && depth == 0) { indecl = 0; finish() }
	next
}
indecl {
	dtext = dtext "\n" $0
	if (ticks($0) % 2) inraw = !inraw
	if (inraw) next
	depth += depthOf($0)
	if ((dkind == "func" || dkind == "type") && $0 == "}") { indecl = 0; depth = 0; finish() }
	else if ((dkind == "var" || dkind == "const") && depth <= 0) { indecl = 0; depth = 0; finish() }
	next
}
{ buf = buf $0 "\n" }
END {
	if (buf ~ /[^\n]/ && last) text[last] = text[last] "\n\n" trimBlank(buf)
	# a name per entity, from general to specific, unique in its object
	for (i = 1; i <= n; i++) {
		nm = (kind[i] == "const") ? ckey[i] : name[i]
		nm = toupper(substr(nm, 1, 1)) substr(nm, 2)
		place = sys[i] SUBSEP obj[i]
		if (kind[i] == "type") { file1[i] = nm; taken[place, nm] = 1 }
	}
	for (i = 1; i <= n; i++) if (kind[i] != "type") {
		nm = (kind[i] == "const") ? ckey[i] : name[i]
		nm = toupper(substr(nm, 1, 1)) substr(nm, 2)
		place = sys[i] SUBSEP obj[i]
		if ((place, nm) in taken) nm = nm (kind[i] == "const" ? "Constants" : kind[i] == "var" ? "Instance" : "Function")
		while ((place, nm) in taken) nm = nm "2"
		taken[place, nm] = 1; file1[i] = nm
	}
	# functions and their callees inside the same system
	for (i = 1; i <= n; i++) if (kind[i] == "func") fidx[sys[i], name[i]] = i
	# per system: constants, types, globals, then functions callee first
	for (s = 1; s <= 13; s++) {
		S = sl[s]; cnt = 0
		split("const type var", ks, " ")
		for (k = 1; k <= 3; k++) for (i = 1; i <= n; i++) if (sys[i] == S && kind[i] == ks[k]) seq[++cnt] = i
		delete mark
		for (i = 1; i <= n; i++) if (sys[i] == S && kind[i] == "func") visit(i)
		total[S] = cnt
		w = (cnt > 99) ? 3 : 2
		for (j = 1; j <= cnt; j++) {
			i = seq[j]
			nm = sprintf("%02d-%0" w "d-survival", s, j)
			if (S != "survival") nm = nm "." S
			if (obj[i] != "") nm = nm "." obj[i]
			nm = nm "." file1[i] ".cx"
			imp = ""
			if (text[i] ~ /(^|[^A-Za-z0-9_.])gl\./) imp = imp "import \"sys/gl\"\n"
			if (text[i] ~ /(^|[^A-Za-z0-9_.])glfw\./) imp = imp "import \"sys/glfw\"\n"
			if (text[i] ~ /(^|[^A-Za-z0-9_.])os\./) imp = imp "import \"sys/os\"\n"
			if (text[i] ~ /(^|[^A-Za-z0-9_.])string\./) imp = imp "import \"sys/string\"\n"
			f = outdir "/" nm
			printf "package main\n\n%s%s%s\n", imp, (imp == "" ? "" : "\n"), text[i] > f
			close(f)
			printf "%s\t%s\t%s\t%s\n", nm, src[i], kind[i], name[i] > (outdir "/.map")
		}
		if (cnt) printf "%02d %s %d\n", s, S, cnt > "/dev/stderr"
	}
}
function visit(i,   t, tok, j) {
	if (mark[i]) return
	mark[i] = 1
	t = text[i]
	while (match(t, /[A-Za-z_][A-Za-z0-9_]*\(/)) {
		tok = substr(t, RSTART, RLENGTH - 1); t = substr(t, RSTART + RLENGTH)
		if ((sys[i], tok) in fidx) { j = fidx[sys[i], tok]; if (j != i) visit(j) }
	}
	seq[++cnt] = i
}
' outdir="$out" $(cat files.txt)
before=$(grep -cE '^(func|type|var) ' $(cat files.txt) | awk -F: '{ s += $2 } END { print s }')
after=$(cat "$out"/*.cx | grep -cE '^(func|type|var) ')
[ "$before" = "$after" ] || { echo "split.sh: $before declarations before, $after after" >&2; rm -r "$out"; exit 1; }
rm $(cat files.txt)
mv "$out"/*.cx .
mv "$out/.map" "$root/.split-map-$(basename "$dir").tsv"
rmdir "$out"
ls *.cx > files.txt

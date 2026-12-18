#!/bin/sh
# scan.sh DIR [RULE...] runs the rule scans of docs/CHECKLIST.md on the .cx
# files of DIR. It prints one violation per line: rule, file:line, name and
# what is wrong. With no RULE it runs them all. See docs/RULES.md.
set -eu
dir=$1
shift
rules=${*:-R01 R02 R03 R04 R05 R06 R07 R08 R09 R10 R11 R12 R13 R14 R15 R16 R18 R19 R22}
here=$(cd "$(dirname "$0")" && pwd)
inv=$(mktemp)
trap 'rm -f "$inv"' EXIT
"$here/scan-inventory.sh" "$dir" > "$inv"

# The system that owns a file: in the refactored layout the second part of
# survival.<system>.<object>.<Name>.cx, in v1 to v8 the table below.
systems_awk='
function ownerOf(f,   p) {
	sub(/^[0-9][0-9]-[0-9][0-9][0-9]?-/, "", f)
	# a noun in package state names its owner system after state
	if (f ~ /^survival\.state\.[a-z]/) { split(f, p, "."); return p[3] }
	return systemOf(f)
}
function systemOf(f,   p) {
	sub(/^[0-9][0-9]-[0-9][0-9][0-9]?-/, "", f)
	if (f ~ /^survival\./) { split(f, p, "."); return (p[2] ~ /^[A-Z]/) ? "survival" : p[2] }
	if (f ~ /^tests\//) return "tests"
	if (f == "main.cx") return "survival"
	if (f == "player.cx") return "player"
	if (f ~ /^(render|view|signs)\.cx$/) return "render"
	if (f == "math.cx") return "math"
	if (f ~ /^(world|vertical|outskirts|night)\.cx$/) return "world"
	if (f == "combat.cx") return "combat"
	if (f ~ /^(zombie|survivor|protest)\.cx$/) return "npc"
	if (f ~ /^(glider|bus)\.cx$/) return "vehicle"
	if (f == "craft.cx") return "item"
	if (f == "radio.cx") return "radio"
	if (f ~ /^(invasion|rally)\.cx$/) return "invasion"
	if (f ~ /^(clues|farm|under|hall|base|coast)\.cx$/) return "site"
	return "unknown"
}
function cap(s) { return toupper(substr(s, 1, 1)) substr(s, 2) }
'

for rule in $rules; do
case $rule in
R01) # every function but main ends in Fof or Fon, and Fof is right
	awk -F'\t' '
	$1 == "func" { n[$4] = $0; calls[$4] = $9; fon[$4] = ($8 != "" || $10 ~ /gl|print|ptrparam/) }
	END {
		do { changed = 0
			for (f in n) if (!fon[f]) { m = split(calls[f], c, ","); for (i = 1; i <= m; i++) if (fon[c[i]]) { fon[f] = 1; changed = 1; break } }
		} while (changed)
		for (f in n) { split(n[f], a, "\t"); if (f == "main") continue
			want = fon[f] ? "Fon" : "Fof"
			if (f !~ /(Fof|Fon)$/) printf "R01\t%s:%s\t%s\tno suffix, wants %s\n", a[2], a[3], f, want
			else if (substr(f, length(f) - 2) != want) printf "R01\t%s:%s\t%s\twrong suffix, wants %s\n", a[2], a[3], f, want }
	}' "$inv" | sort ;;
R02) # one function, type, enum (a const group) or global per file
	awk -F'\t' '
	{ k = $1; key = $4; if (k == "const") { key = $4; sub(/[A-Z][a-z0-9]*$/, "", key); k = "enum"
	    subj = $2; sub(/\.cx$/, "", subj); sub(/.*\./, "", subj); if (index($4, subj) == 1 || subj ~ /^GlobalSettings/) key = subj }
	  if (!((FS $2 FS k FS key) in seen)) { seen[FS $2 FS k FS key] = 1; cnt[$2]++; line[$2, cnt[$2]] = $3 FS k " " key } }
	END { for (f in cnt) if (cnt[f] > 1) for (i = 2; i <= cnt[f]; i++) { split(line[f, i], a, FS); printf "R02\t%s:%s\t%s\tdeclaration %d of %d in the file\n", f, a[1], a[2], i, cnt[f] } }' "$inv" | sort ;;
R03) # file name survival.<system>.<object>.<Name>.cx or survival.<system>.<Name>.cx
	for f in "$dir"/*.cx; do b=$(basename "$f")
		echo "$b" | sed -E 's/^[0-9]{2}-[0-9]{2,3}-//' | grep -Eq '^survival\.([a-z]+\.){0,3}[A-Z][A-Za-z0-9]*\.cx$' || printf 'R03\t%s:1\t%s\tnot project[.system[.object]].Name.cx\n' "$b" "$b"
	done ;;
R04) # a file holds nouns (type, var, const) or verbs (func), never both
	awk -F'\t' '{ if ($1 == "func") v[$2]++; else n[$2]++ }
	END { for (f in v) if (f in n) printf "R04\t%s:1\t%s\t%d nouns and %d verbs in one file\n", f, f, n[f], v[f] }' "$inv" | sort ;;
R05) # verbs: System[Object]Verb(Fof|Fon), prefix = the owning system
	awk -F'\t' "$systems_awk"'
	$1 == "func" && $4 != "main" { s = cap(ownerOf($2)); if (s == "State") s = "SurvivalState"; if (index($4, s) != 1) printf "R05\t%s:%s\t%s\tverb lacks system prefix %s\n", $2, $3, $4, s }' "$inv" | sort ;;
R06) # nouns: System[Object]Noun, prefix = the owning system
	awk -F'\t' "$systems_awk"'
	# the state types are project nouns kept in system 00 (R12, R18)
	$1 != "func" { s = cap(ownerOf($2)); if (s == "State") s = "SurvivalState"; if (index(cap($4), s) != 1) printf "R06\t%s:%s\t%s\t%s lacks system prefix %s\n", $2, $3, $4, $1, s }' "$inv" | sort ;;
R07) # a global is written by functions of one system only
	awk -F'\t' "$systems_awk"'
	$1 == "var" { owner[$4] = systemOf($2); where[$4] = $2 ":" $3 }
	$1 == "func" && $8 != "" { m = split($8, w, ","); for (i = 1; i <= m; i++) { s = systemOf($2); if (!((w[i], s) in seen)) { seen[w[i], s] = 1; writers[w[i]] = writers[w[i]] " " s } } }
	END { for (g in writers) { m = split(writers[g], a, " "); if (m > 1) printf "R07\t%s\t%s\twritten by systems%s\n", where[g], g, writers[g] } }' "$inv" | sort ;;
R08|R09|R10) # init, update and teardown verbs are called only from main
	case $rule in R08) re='(Init|Reset|Setup|Prepare|Bake|Build|Load)(Fon|Fof)?$' ;; R09) re='(Update|Step)(Fon|Fof)?$' ;; R10) re='(Teardown|Unload|Clear|Free)(Fon|Fof)?$' ;; esac
	awk -F'\t' -v rule="$rule" -v re="$re" '
	$1 == "func" { m = split($9, c, ","); for (i = 1; i <= m; i++) if (c[i] ~ re && c[i] !~ /(line|Reach)Clear/ && $4 != "main") { k = $4 SUBSEP c[i]; if (!(k in seen)) { seen[k] = 1; printf "%s\t%s:%s\t%s\tcalls %s\n", rule, $2, $3, $4, c[i] } } }' "$inv" | sort ;;
R11) # every global lives in a pool inside the state; no local noun instances
	awk -F'\t' '$1 == "var" && $4 != "survivalState" { printf "R11\t%s:%s\t%s\tglobal outside the state pools\n", $2, $3, $4 }
	$1 == "func" && $10 ~ /localstruct/ { printf "R11\t%s:%s\t%s\tlocal struct instance outside a pool\n", $2, $3, $4 }' "$inv" | sort ;;
R12) # one state type holds every pool; main holds its one instance
	grep -q '^type SurvivalState struct' "$dir"/*.cx || printf 'R12\tmain.cx:1\tSurvivalState\tno state type\n'
	grep -q '^var survivalState SurvivalState' "$dir"/*.cx || printf 'R12\tmain.cx:1\tsurvivalState\tmain holds no state instance\n' ;;
R13) # global (singleton) and instance (per area) data are apart
	awk -F'\t' '$1 == "var" && $4 != "survivalState" { printf "R13\t%s:%s\t%s\tunclassified global, not in SurvivalStateGlobal or SurvivalStateArea\n", $2, $3, $4 }' "$inv" | sort
	grep -Eq 'func [A-Z][a-z]+AreaUnloadFon' "$dir"/*.cx || printf 'R13\tmain.cx:1\tSurvivalStateArea\tno area load and unload\n'
	grep -Eq 'func SurvivalState(Save|Load)Fon' "$dir"/*.cx || printf 'R13\tmain.cx:1\tSurvivalState\tno state save and load\n' ;;
R14) # a function called once or twice is inlined, except main level entry verbs and verbs other systems call
	hot=$(grep -v "^#" "$(dirname "$0")/r14-exceptions.txt" | cut -f1 | paste -sd"|" -)
	awk -F'\t' -v hot="^(${hot:-none})$" -v entry='(Init|Reset|Setup|Prepare|Bake|Build|Load|Update|Step|Draw|Teardown|Unload)(Fon|Fof)?$' "$systems_awk"'
	$1 == "func" { def[$4] = $2 ":" $3; sys[$4] = systemOf($2); n++; caller[n] = $4; calls[n] = $9 }
	END {
		for (k = 1; k <= n; k++) { m = split(calls[k], c, ","); for (i = 1; i <= m; i++) { uses[c[i]]++; if (caller[k] == "main") frommain[c[i]] = 1; if (c[i] == caller[k]) rec[c[i]] = 1; if ((c[i] in sys) && sys[c[i]] != sys[caller[k]]) foreign[c[i]] = 1 } }
		for (f in def) if (f != "main" && !(f in frommain) && !(f in rec) && !(f in foreign) && f !~ hot && f !~ entry && uses[f] >= 1 && uses[f] <= 2) printf "R14\t%s\t%s\t%d use(s), inline\n", def[f], f, uses[f] }' "$inv" | sort ;;
R15) # names are whole words: no one letter tail, no bare short names
	awk -F'\t' '{ n = $4; w = gsub(/[A-Z]/, "&", n) }
	($4 ~ /[a-z][A-Z]$/ && $4 !~ /[a-z][XYZRGB]$/ || $4 ~ /(^|[a-z])(Tmp|Temp|Misc|Util|Helper|Data|Info|Do|Num|Cnt|Idx|Pos|Dir|Vec)([A-Z]|$)/ || ($1 == "func" && w == 0 && $4 != "main")) { printf "R15\t%s:%s\t%s\tunclear or abbreviated name\n", $2, $3, $4 }' "$inv" | sort ;;
R16) # no str parameter in a function reached from the frame loop; the request runner is the one formatter
	awk -F'\t' '
	$1 == "func" { calls[$4] = $9; flags[$4] = $10; def[$4] = $2 ":" $3; strres[$4] = ($6 ~ /str/ || $0 ~ /\) str/) }
	END {
		m = split(calls["main"], c, ","); for (i = 1; i <= m; i++) if (c[i] !~ /(Init|Reset|Setup|Prepare|Bake|Build|Load)(Fon|Fof)?$/) { hot[c[i]] = 1; q[++qn] = c[i] }
		for (h = 1; h <= qn; h++) { k = split(calls[q[h]], d, ","); for (i = 1; i <= k; i++) if (!(d[i] in hot) && (d[i] in def) && d[i] !~ /(Init|Reset|Setup|Prepare|Bake|Build|Load)(Fon|Fof)?$/) { hot[d[i]] = 1; q[++qn] = d[i] } }
		for (f in hot) if (flags[f] ~ /strparam/) printf "R16\t%s\t%s\tstr parameter on the frame path\n", def[f], f
		for (f in hot) if (flags[f] ~ /strformat/ && f !~ /^(survivalSay|SurvivalRequestsRunFon)$/) printf "R16\t%s\t%s\tstr value formatted on the frame path\n", def[f], f
	}' "$inv" | sort ;;
R18) # SS-FF numbered files; no import cycles; no call cycles
	for f in "$dir"/*.cx; do b=$(basename "$f")
		echo "$b" | grep -Eq '^[0-9]{2}-[0-9]{2,3}-survival\.' || printf 'R18\t%s:1\t%s\tnot numbered SS-FF-\n' "$b" "$b"
	done
	# a system imports only systems with a lower number
	awk '
	FNR == 1 { split(FILENAME, p, "/"); b = p[length(p)]; ss = substr(b, 1, 2); pkg = "" }
	/^package / { pkg = $2; num[pkg] = ss }
	/^import "[a-z_]+"/ { i = $2; gsub(/"/, "", i); if (i !~ /^sys\//) imp[pkg, i] = b ":" FNR }
	END { for (k in imp) { split(k, a, SUBSEP); if ((a[2] in num) && num[a[2]] >= num[a[1]]) printf "R18\t%s\t%s\timports %s, not of a lower system number\n", imp[k], a[1], a[2] } }
	' "$dir"/*.cx | sort
	# call cycles: a function that reaches itself through calls
	awk -F'\t' '
	$1 == "func" { def[$4] = $2 ":" $3; calls[$4] = $9 }
	END {
		for (f in def) { m = split(calls[f], c, ","); for (i = 1; i <= m; i++) if (c[i] in def) edge[f, c[i]] = 1 }
		for (f in def) {
			delete seen; qn = 0; q[++qn] = f; found = 0
			for (h = 1; h <= qn && !found; h++) { m = split(calls[q[h]], c, ","); for (i = 1; i <= m; i++) { g = c[i]; if (!(g in def)) continue; if (g == f) { found = 1; break }; if (!(g in seen)) { seen[g] = 1; q[++qn] = g } } }
			if (found) printf "R18\t%s\t%s\tin a call cycle\n", def[f], f
		}
	}' "$inv" | sort ;;
R19) # tests drive the real game: no unit tests
	for f in "$dir"/*.cx; do b=$(basename "$f")
		case "$b" in test*|Test*|*_test.cx|*Test.cx|*.test.*|*Test.*) printf 'R19\t%s:1\t%s\ta unit test source\n' "$b" "$b" ;; esac
		awk -v b="$b" '/^func ([Tt]est[A-Z_(]|[A-Za-z0-9_]*Test\()/ { n = $2; sub(/\(.*/, "", n); printf "R19\t%s:%d\t%s\ta unit test function\n", b, FNR, n }' "$f"
	done
	for d in "$dir"/tests/*/; do [ -d "$d" ] || continue; n=$(basename "$d")
		if [ ! -f "$d/steps.txt" ] || ! grep -q '^open /' "$d/steps.txt"; then
			printf 'R19\ttests/%s/steps.txt:1\t%s\tdoes not open the game, so it is not a play test\n' "$n" "$n"
		fi
	done ;;
R22) # the CX runtime lives in runtime/cx/<version>/, not in a game folder
	for f in "$dir"/*.wasm "$dir"/wasm_exec*.js "$dir"/jsfs.js "$dir"/fsbridge.js "$dir"/proc.js; do
		[ -f "$f" ] || continue; b=$(basename "$f")
		printf 'R22\t%s:1\t%s\ta runtime file in a game source folder, move it to runtime/cx/<version>/\n' "$b" "$b"
	done ;;
*) echo "scan.sh: unknown rule $rule" >&2; exit 2 ;;
esac
done

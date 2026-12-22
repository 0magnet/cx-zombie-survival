#!/bin/sh
# tasks-from-scan.sh DIR makes a task folder under tasks/ for each rule and
# system that scripts/scan.sh DIR reports and that has no folder yet, puts
# a "// task" comment above each violating declaration in DIR, and
# rewrites tasks/INDEX.txt. Run it again after a scan finds more. R17 of
# docs/rules/RULES.md.
set -eu
dir=$1
root=$(cd "$(dirname "$0")/.." && pwd)
scan=$(mktemp)
trap 'rm -f "$scan"' EXIT
# Old task comments go first, so the scan's line numbers are the ones the
# comments are put back at.
for f in "$dir"/*.cx; do
	grep -v '^// task [0-9][0-9][0-9][0-9][0-9] R[0-9]' "$f" > "$f.tmp" || true
	mv "$f.tmp" "$f"
done
"$root/scripts/scan.sh" "$dir" > "$scan"
# the version is in the first line of CHANGES.md, as the folder is always game/
version=$(sed -n "1s/^# \(v[0-9]*\) changes.*/\1/p" "$dir/CHANGES.md")

# The system of each violation, the same table as scan.sh.
systemOf=$(sed -n "/^systems_awk='/,/^'/p" "$root/scripts/scan.sh" | sed '1s/^systems_awk=.//; $d')

# a clean scan writes no rows. The comment list gets a row that names no
# file, since the awk below reads it as its first file and an empty one
# would make it read the source as the list
: > "$root/tasks/.index.tsv"
printf -- "-\t-1\t-\n" > "$root/tasks/.comments.tsv"
awk -F'\t' -v root="$root" -v dir="$dir" -v version="$version" -v day="$(TZ=UTC date +%y%m%d)" "$systemOf"'
BEGIN {
	short["R01"] = "suffix";        text["R01"] = "Fof and Fon suffix on every function and its file"
	short["R02"] = "one-per-file";  text["R02"] = "one function, type, enum or constant group per file"
	short["R03"] = "file-name";     text["R03"] = "files named survival.<system>[.<object>].<Name>.cx"
	short["R04"] = "noun-verb";     text["R04"] = "a file holds nouns or verbs, never both"
	short["R05"] = "verb-prefix";   text["R05"] = "verbs named <System>[<Object>]<Verb>Fof|Fon"
	short["R06"] = "noun-prefix";   text["R06"] = "nouns named <System>[<Object>]<Noun>"
	short["R07"] = "owner";         text["R07"] = "each noun owned and written by one system"
	short["R08"] = "init-chain";    text["R08"] = "init verbs called only from main, no init chaining"
	short["R09"] = "update-chain";  text["R09"] = "update verbs called only from main, no update chaining"
	short["R10"] = "teardown-chain"; text["R10"] = "teardown verbs called only from main, no teardown chaining"
	short["R11"] = "pool";          text["R11"] = "every noun instance in a pool, no state outside a pool, no new"
	short["R12"] = "state";         text["R12"] = "one state class holds the pools, main holds its instance"
	short["R13"] = "global-area";   text["R13"] = "global (singleton) data apart from area (instance) data, with load, unload, save and load"
	short["R14"] = "inline";        text["R14"] = "inline functions with one or two uses"
	short["R15"] = "names";         text["R15"] = "clear verbose names, no abbreviations"
	short["R16"] = "hot-strings";   text["R16"] = "no string passing on the frame path"
	short["R18"] = "numbered-no-cycles"; text["R18"] = "files numbered SS-FF in import and dependency order, no import or call cycles"
	short["R19"] = "unit-tests";    text["R19"] = "tests are integration and functional play tests, no unit tests"
	short["R22"] = "runtime-files"; text["R22"] = "no .wasm or CX runtime script in a game source folder"
	step["R01"] = 6; step["R02"] = 6; step["R03"] = 6; step["R04"] = 6; step["R05"] = 6; step["R06"] = 6; step["R07"] = 6
	step["R08"] = 3; step["R09"] = 3; step["R10"] = 3; step["R11"] = 4; step["R12"] = 4; step["R13"] = 4; step["R14"] = 2
	step["R15"] = 6; step["R16"] = 5; step["R18"] = 6; step["R19"] = 0; step["R22"] = 0
	fix["R01"] = "Rename each function with the suffix the scan asks for (Fon writes state, draws, prints or calls a Fon; Fof does none of these)."
	fix["R02"] = "Split each declaration into its own file, named as in docs/rules/NAMING.md."
	fix["R03"] = "Move the declarations of the file to survival.<system>[.<object>].<Name>.cx files and delete the old file."
	fix["R04"] = "Put the nouns (types, constants, globals) and the verbs (functions) of the file in separate files."
	fix["R05"] = "Rename each verb to <System>[<Object>]<Verb>Fof|Fon with the owning system of docs/rules/NAMING.md, and move it to that system'"'"'s package."
	fix["R06"] = "Rename each noun to <System>[<Object>]<Noun> with its owning system, and move it to that system'"'"'s package."
	fix["R07"] = "Only the owning system writes the noun; other systems call a Fon of the owner."
	fix["R08"] = "Main calls the init verb directly; the caller no longer chains it."
	fix["R09"] = "Main calls the update verb directly, or the per object update is inlined into its system update."
	fix["R10"] = "Main calls the teardown or unload verb directly; split a Reset into an unload and a load."
	fix["R11"] = "Move the global into a pool or singleton of SurvivalState; make local noun instances pool slots."
	fix["R12"] = "Add SurvivalState, SurvivalStateGlobal and SurvivalStateArea, and var survivalState in main."
	fix["R13"] = "Classify the global as G or A (docs/rules/NAMING.md) and move it into SurvivalStateGlobal or SurvivalStateArea; add area load and unload and state save and load."
	fix["R14"] = "Write the function into its callers and delete it."
	fix["R15"] = "Rename with whole words."
	fix["R16"] = "Pass a table index instead of a str; format text only in SurvivalRequestsRunFon."
	fix["R18"] = "Number the files SS-FF in import and dependency order; break each call cycle (a lower system writes a request to its own outbox pool, the higher one reads it in its update)."
	fix["R19"] = "Delete the unit test, or turn it into a play test that opens the game (tests/<name>/steps.txt with an open line) and checks what the player sees or the @ev lines."
	fix["R22"] = "Move the file to runtime/cx/<version or sha1>/ and load it from there in index.html and game.js."
}
FNR == NR { if ($0 ~ /^[0-9]{6}-[0-9]{5}-/) { n = substr($0, 8, 5) + 0; if (n > last) last = n; k = substr($0, 14); have[k] = $0 }; next }
{
	r = $1; split($2, fl, ":"); sys = systemOf(fl[1]); if ($2 ~ /^main\.cx:1$/ && (r == "R12" || r == "R13") && $3 ~ /^(SurvivalState|SurvivalStateArea|survivalState)$/) sys = "survival"
	k = tolower(r) "-" short[r] "-" sys
	if (!(k in have) && !(k in made)) { last++; made[k] = sprintf("%s-%05d-%s", day, last, k); order[++on] = k; have[k] = made[k] }
	t = have[k]; num = substr(t, 8, 5)
	items[k] = items[k] sprintf("- %s %s: %s\n", $2, $3, $4); count[k]++
	tag = num " " r; if (r == "R01") { w = $4; sub(/.* wants /, "", w); tag = tag " " w }
	if (!((fl[1], fl[2], num) in done)) { done[fl[1], fl[2], num] = 1; ln = fl[2]; if (r == "R03" || r == "R04" || r == "R12" || (r == "R13" && fl[2] == 1)) ln = 0; c = (fl[1] SUBSEP ln); tags[c] = (c in tags) ? tags[c] ", " tag : tag }
	allk[k] = 1
}
END {
	for (k in allk) {
		t = have[k]; d = root "/tasks/" t; system("mkdir -p \"" d "\"")
		split(k, kp, "-"); r = toupper(kp[1]); sys = kp[length(kp)]
		f = d "/task.txt"
		printf "%s %s: %s, system %s\n\n- Status: open\n- Version: %s\n- Kind: refactor (code rules 2026-12-16)\n- Rule: %s, %s. See docs/rules/RULES.md.\n- Plan step: %d of docs/rules/REFACTOR-PLAN.md\n- Found by: scripts/scan.sh %s %s\n- Count: %d (line numbers count without the // task comments)\n\nFix\n\n%s Delete this folder and the // task %s comments in the commit that fixes the last line below, and update tasks/INDEX.txt.\n\nViolations\n\n%s", substr(t, 8, 5), r, text[r], sys, version, r, text[r], step[r], dir, r, count[k], fix[r], substr(t, 8, 5), items[k] > f
		close(f)
		printf "%s\t%s\t%s\t%d\n", t, r, sys, count[k] > (root "/tasks/.index.tsv")
	}
	for (c in tags) { split(c, cp, SUBSEP); printf "%s\t%s\t%s\n", cp[1], cp[2], tags[c] > (root "/tasks/.comments.tsv") }
}' "$(ls "$root/tasks" | sort > "$root/tasks/.list"; echo "$root/tasks/.list")" "$scan"
rm -f "$root/tasks/.list"

# Comments: drop the old task comments of DIR, then put one above each
# tagged declaration, or after the package line for a file level task.
for f in "$dir"/*.cx; do
	b=$(basename "$f")
	awk -F'\t' -v b="$b" '
	FNR == NR { if ($1 == b) tag[$2] = $3; next }
	/^\/\/ task [0-9][0-9][0-9][0-9][0-9] R[0-9]/ { next }
	{ print; if (FNR == 1 && (0 in tag)) print "// task " tag[0] }
	' "$root/tasks/.comments.tsv" "$f" > "$f.tmp"
	awk -F'\t' -v b="$b" '
	FNR == NR { if ($1 == b && $2 != 0) tag[$2] = $3; next }
	{ if (!/^\/\/ task [0-9][0-9][0-9][0-9][0-9] R[0-9]/) { n++; if (n in tag) print "// task " tag[n] }; print }
	' "$root/tasks/.comments.tsv" "$f.tmp" > "$f"
	rm -f "$f.tmp"
done

# Index: one line per folder and the count per rule, plain text.
{
	echo "Rule tasks"
	echo
	echo "One folder per issue, one rule in one system (R17 of docs/rules/RULES.md),"
	echo "named yymmdd-NNNNN-name (R21). Made by scripts/tasks-from-scan.sh $dir;"
	echo "a fix deletes its folder."
	echo
	echo "Count per rule"
	echo
	printf '%-6s %8s %11s\n' rule folders violations
	sort -t "$(printf '\t')" -k2,2 "$root/tasks/.index.tsv" | awk -F'\t' '{ f[$2]++; v[$2] += $4 } END { for (r in f) printf "%-6s %8d %11d\n", r, f[r], v[r] }' | sort
	echo
	echo "Folders"
	echo
	sort -t- -k2,2 "$root/tasks/.index.tsv" | awk -F'\t' '{ printf "- %s: %s, %d\n", $1, $2, $4 }'
	echo
	echo "Other tasks (bugs, features)"
	echo
	ls "$root/tasks" | grep -E '^[0-9]{6}-[0-9]{5}-' | grep -Ev '^[0-9]{6}-[0-9]{5}-r[0-9]{2}-' | sort -t- -k2,2 | while read -r t; do
		printf -- '- %s: %s\n' "$t" "$(sed -n '1s/^[0-9]* //p' "$root/tasks/$t/task.txt")"
	done
} > "$root/tasks/INDEX.txt"
rm -f "$root/tasks/.index.tsv" "$root/tasks/.comments.tsv"

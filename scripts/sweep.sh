#!/bin/sh
# sweep.sh DIR is the periodic sweep of R20 in docs/rules/RULES.md. It runs
# every scan of docs/rules/CHECKLIST.md, files a task folder for each new
# violation (scripts/tasks-from-scan.sh), removes the folders of rules
# that are done, and prints the count per rule.
# Run it after every step and before every merge to main. It fails on a
# unit test (R19), on a runtime file in the game folder (R22), on a
# files.txt that does not list the sources, and on a
# task that breaks the tasks/ layout (R21, scripts/scan-tasks.sh).
set -eu
dir=${1:-game}
root=$(cd "$(dirname "$0")/.." && pwd)
before=$(ls "$root/tasks" | grep -E '^[0-9]{6}-[0-9]{5}-' | sort)
"$root/scripts/tasks-from-scan.sh" "$dir"
# a rule folder the scan no longer reports is done: it goes (R17)
for t in $(ls "$root/tasks" | grep -E '^[0-9]{6}-[0-9]{5}-r[0-9]{2}-'); do
	if ! grep -q "^- $t:" "$root/tasks/INDEX.txt"; then
		rm -r "${root:?}/tasks/$t"
		echo "done, folder removed: $t"
	fi
done
after=$(ls "$root/tasks" | grep -E '^[0-9]{6}-[0-9]{5}-' | sort)
fail=0
echo "sweep $dir: violations per rule"
"$root/scripts/scan.sh" "$dir" | cut -f1 | sort | uniq -c
made=$(printf '%s\n' "$after" | grep -vxF "$before" || true)
if [ -n "$made" ]; then
	echo "new task folders:"
	printf '  %s\n' $made
fi
unit=$("$root/scripts/scan.sh" "$dir" R19)
if [ -n "$unit" ]; then
	echo "unit tests are banned (R19):"
	printf '%s\n' "$unit"
	fail=1
fi
runtime=$("$root/scripts/scan.sh" "$dir" R22)
if [ -n "$runtime" ]; then
	echo "runtime files belong in runtime/cx/<version>/ (R22):"
	printf '%s\n' "$runtime"
	fail=1
fi
if [ -f "$dir/files.txt" ] && ! (cd "$dir" && ls *.cx | diff -q - files.txt > /dev/null); then
	echo "files.txt does not list the sources of $dir: run ls *.cx > files.txt there"
	fail=1
fi
if ! "$root/scripts/scan-tasks.sh"; then
	fail=1
fi
exit $fail

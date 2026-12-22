#!/bin/sh
# scan-tasks.sh checks the layout of tasks/ (R21 of docs/rules/RULES.md,
# message 6888): every task is a folder yymmdd-NNNNN-name holding task.txt,
# no number is used twice, and no .md file is left in tasks/. It prints one
# line per problem and fails when there is one.
set -eu
root=$(cd "$(dirname "$0")/.." && pwd)
cd "$root/tasks"
fail=0
problem() { echo "R21 tasks/$1: $2"; fail=1; }
for p in *; do
	case $p in
	README.txt | INDEX.txt | CHANGELOG.txt) continue ;;
	esac
	if [ ! -d "$p" ]; then
		problem "$p" "a task is a folder yymmdd-NNNNN-name, not a file"
	elif ! printf '%s\n' "$p" | grep -Eq '^[0-9]{2}(0[1-9]|1[0-2])(0[1-9]|[12][0-9]|3[01])-[0-9]{5}-[a-z0-9]+(-[a-z0-9]+)*$'; then
		problem "$p" "folder name is not yymmdd-NNNNN-name"
	elif [ ! -f "$p/task.txt" ]; then
		problem "$p" "no task.txt"
	fi
done
find . -name '*.md' | sed 's|^\./||' | while read -r f; do
	echo "R21 tasks/$f: task files are .txt, not .md"
done | grep . && fail=1
ls | grep -E '^[0-9]{6}-[0-9]{5}-' | cut -c8-12 | sort | uniq -d | while read -r n; do
	echo "R21 tasks: number $n is used twice"
done | grep . && fail=1
exit $fail

#!/bin/sh
# Counts the CX code of the game per package and draws which package imports
# which. gocloc and goda do not read CX.
#   scripts/size.sh          print the README table
#   scripts/size.sh graph    write docs/package-graph.svg (needs graphviz),
#                            without the arrows to state, which all import
set -eu
cd "$(dirname "$0")/.."

# package, code, comment, blank and func lines of each file
file_sizes() {
	git ls-files 'game/*.cx' | while read -r file; do
		awk '
			{ sub(/\r$/, ""); gsub(/^[ \t]+/, "") }
			/^package / && !name { name = $2 }
			/^func / { funcs++ }
			$0 == "" { blank++; next }
			/^\/\// { comment++; next }
			{ code++ }
			END { print name, code + 0, comment + 0, blank + 0, funcs + 0 }' "$file"
	done
}

# importing package, imported package, number of files, without sys libraries
package_imports() {
	git ls-files 'game/*.cx' | while read -r file; do
		awk '
			/^package / && !name { name = $2; sub(/\r$/, "", name) }
			/^import "/ { split($0, part, "\""); if (part[2] !~ /^sys\// && part[2] != name) print name, part[2] }' "$file"
	done | sort | uniq -c | awk '{ print $2, $3, $1 }'
}

case "${1:-table}" in
table)
	file_sizes | awk '
		{ files[$1]++; code[$1] += $2; comment[$1] += $3; blank[$1] += $4; funcs[$1] += $5
		  f++; c += $2; m += $3; b += $4; n += $5 }
		END {
			for (p in files) printf "1 %d | %s | %d | %d | %d | %d | %d |\n", code[p], p, files[p], funcs[p], code[p], comment[p], blank[p]
			printf "0 0 | **total** | %d | %d | %d | %d | %d |\n", f, n, c, m, b
		}' | sort -k1,1nr -k2,2nr | cut -d' ' -f3- | {
		echo '| package | files | functions | code | comment | blank |'
		echo '|---|---:|---:|---:|---:|---:|'
		cat
	}
	;;
graph)
	{
		echo 'digraph packages { rankdir=LR; node [shape=box, fontname="sans-serif", style=filled, fillcolor=white];'
		package_imports | awk '$2 != "state" { printf "\"%s\" -> \"%s\" [label=%d, fontname=\"sans-serif\", fontsize=10];\n", $1, $2, $3 }'
		echo '}'
	} | dot -Tsvg -Gbgcolor=white > docs/package-graph.svg
	;;
*)
	echo "usage: scripts/size.sh [table|graph]" >&2
	exit 2
	;;
esac

#!/bin/sh
# site.sh OUT [REF] builds the pages site in OUT: index.html, runtime/, shots/
# and game/ of REF (default HEAD), and game/ of every tag v0.0.N as vN/. The
# runtime folders of all tags are merged, as each vN loads ../runtime/.
set -eu
out=$1
ref=${2:-HEAD}
cd "$(dirname "$0")/.."
[ -n "$(git tag -l 'v0.0.*')" ] || { echo "no v0.0.N tags, fetch them first" >&2; exit 1; }
mkdir -p "$out"
for tag in $(git tag -l 'v0.0.*'); do
	n=${tag#v0.0.}
	mkdir -p "$out/v$n"
	git archive "$tag:game" | tar -x -C "$out/v$n"
	git archive "$tag" runtime | tar -x -C "$out"
	echo "$tag -> v$n/"
done
git archive "$ref" index.html game runtime shots | tar -x -C "$out"
# a version on the top page without its tag would be a dead link
for n in $(grep -o 'href="v[0-9]*/"' "$out/index.html" | tr -dc '0-9\n'); do
	[ -f "$out/v$n/index.html" ] || { echo "index.html links v$n/, but there is no tag v0.0.$n" >&2; exit 1; }
done

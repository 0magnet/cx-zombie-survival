CX runtime, build sha1-d6d4e8abd0

The CX compiler and VM built for js/wasm (cx.wasm) and the scripts that
run it in a page: Go's wasm_exec.js, the in-page file system jsfs.js and
fsbridge.js, and the process runner proc.js. They come from the CX
playground (github.com/skycoin/skycoin-cx-playground). The playground
build they came from was not recorded, so the folder is named by the
sha1 of cx.wasm.

sha1 of each file:
    d6d4e8abd021cdb6cdf960ff597e2915d719e3c7  cx.wasm
    76225150a8ed5b35ffbf3f0ea32375b55a6e2a93  wasm_exec.js
    931f5549747e031683eeb43cf98f463a6a1fd9e5  jsfs.js
    fa201b3b8582bc35246eac23bd26b4960e26b463  fsbridge.js
    7d5f9e0a3dc8ca3ef04a811f186fa659f26e05dd  proc.js

Every version, v1 to v8, loads these same files by a relative path from
its index.html and game.js (R22 of docs/rules/RULES.md, Synth 6884). A
new CX build goes in a new folder next to this one, and only the
versions that move to it change their paths.

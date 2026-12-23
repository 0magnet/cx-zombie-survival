CX runtime, build sha1-8149afe627

The CX compiler and VM built for js/wasm (cx.wasm) and the scripts that
run it in a page, as in sha1-0c0c9010c4. Only cx.wasm differs.

cx.wasm was built from github.com/skycoin/skycoin-cx-playground/web at
e92df43a9d7e with its skycoin-cx dependency moved to ba7a6a4f0ca9
(skycoin/skycoin-cx #914, a program that uses reflect with a heap or any
file function runs on the fast vm, and #915, a click with the pointer locked):

    go get github.com/skycoin/skycoin-cx@ba7a6a4f0ca9
    GOOS=js GOARCH=wasm go build -tags cxfx -o cx.wasm ./cmd/cx

with go1.27.5. wasm_exec.js is the one of go1.27.5, the same file as in
sha1-0c0c9010c4. v11 loads this folder. This runtime listens to pointer
events, so a page that makes up mouse events needs PointerEvent.

sha1 of each file:
    8149afe62764736428ef59a477d6ed87b2562f5e  cx.wasm
    76225150a8ed5b35ffbf3f0ea32375b55a6e2a93  wasm_exec.js
    931f5549747e031683eeb43cf98f463a6a1fd9e5  jsfs.js
    fa201b3b8582bc35246eac23bd26b4960e26b463  fsbridge.js
    7d5f9e0a3dc8ca3ef04a811f186fa659f26e05dd  proc.js

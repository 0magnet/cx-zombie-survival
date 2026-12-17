CX runtime, build sha1-0c0c9010c4

The CX compiler and VM built for js/wasm (cx.wasm) and the scripts that
run it in a page, as in sha1-d6d4e8abd0. Only cx.wasm differs.

cx.wasm was built from github.com/skycoin/skycoin-cx-playground/web at
77c0b1a41b89 with its skycoin-cx dependency moved to 36fffdda09cc
(skycoin/skycoin-cx #874, "x := expr" no longer copies the whole struct
that expr reads):

    go get github.com/skycoin/skycoin-cx@36fffdda
    GOOS=js GOARCH=wasm go build -tags cxfx -o cx.wasm ./cmd/cx

with go1.27.5. wasm_exec.js is the one of go1.27.5, the same file as in
sha1-d6d4e8abd0. v8 loads this folder; v1 to v7 stay on sha1-d6d4e8abd0.

sha1 of each file:
    0c0c9010c486f71af4a6b636f49ab4f57a931abb  cx.wasm
    76225150a8ed5b35ffbf3f0ea32375b55a6e2a93  wasm_exec.js
    931f5549747e031683eeb43cf98f463a6a1fd9e5  jsfs.js
    fa201b3b8582bc35246eac23bd26b4960e26b463  fsbridge.js
    7d5f9e0a3dc8ca3ef04a811f186fa659f26e05dd  proc.js

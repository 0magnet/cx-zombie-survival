CX runtime, build sha1-85d2cbb005

The CX compiler and virtual machine (VM) built for js/wasm (cx.wasm) and the scripts that
run it in a page. This runtime takes the function names of CX language
version 2612300001 and refuses the older names. v12 loads this folder.

cx.wasm was built from github.com/skycoin/skycoin-cx-playground/web at
7e72fab with its skycoin-cx dependency moved to 78848e77e3e8:

    go get github.com/skycoin/skycoin-cx@78848e77e3e8
    sed -i 's/cx\.Run(/cx.CommandWithArgumentsExecuteFon(/' cmd/cx/main.go
    GOOS=js GOARCH=wasm go build -tags cxfx -o cx.wasm ./cmd/cx

The builder used go1.27.5. The sed command is needed because skycoin-cx renamed the Go
function Run. wasm_exec.js is the one of go1.27.5, the same file as in
sha1-8149afe627. jsfs.js, fsbridge.js and proc.js are those of
github.com/0magnet/bottle cd497bcd4e7d, which that playground commit uses.

sha1 of each file:
    85d2cbb0051400d2a164538fae111f8f93c1f7ce  cx.wasm
    76225150a8ed5b35ffbf3f0ea32375b55a6e2a93  wasm_exec.js
    b5e2a3db802916a5ba6a14846a50e12b9e8fc560  jsfs.js
    ba4d2c9b00422b8a19218fe2e61c2a8b32db0963  fsbridge.js
    f73d9bf718d6c2f2ea5168fe9c5a405b77a590fa  proc.js

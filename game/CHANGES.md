# v12 changes

v12 is v11 on the current CX. The rules, the world and the look of the game
are the same. The changes of the versions before v12 are in `game/CHANGES.md`
of their tags, `v0.0.1` to `v0.0.11`.

## New names of the CX library functions

CX language version 2612300001 gives most library functions a new name, and
the compiler refuses the old name. The game called 12 of these functions, in
five files.

| old name | new name |
|---|---|
| `os.ArgRead` | `os.CommandLineReadArgumentBytes` |
| `os.Close` | `os.FileDescriptorClose` |
| `os.Create` | `os.FileCreate` |
| `os.Open` | `os.FileOpenWithReadAccess` |
| `os.OutputFlush` | `os.StandardOutputFlushBuffer` |
| `os.ReadUI8Slice` | `os.FileDescriptorReadUi8Slice` |
| `os.WriteUI8Slice` | `os.FileDescriptorWriteUi8Slice` |
| `reflect.CxTypeOfValueGet` | `reflect.CxValueReadType` |
| `serialize.CxSerializeEncodedSizeInBytesGet` | `serialize.CxTypeComputeEncodedSizeInBytes` |
| `serialize.CxSerializeValueDecode` | `serialize.CxValueDecodeFromBytes` |
| `serialize.CxSerializeValueEncode` | `serialize.CxValueEncodeToBytes` |
| `string.BytesOfString` | `string.ConvertStringToBytes` |

## New runtime

v12 loads `runtime/cx/sha1-85d2cbb005/`, built from skycoin-cx 78848e77e3e8.
Its `cx.wasm` has 42.7 MB, and that of v11 has 34.4 MB.

The table shows medians of three runs in headless Brave at 1024 by 768. The test
program runs v11 and v12 in turn. CPU time is that of all browser processes. The
screen limits the frame rate to 60. The test program repeated a run when other
programs used more than 2.5 of the 8 processors.

| scene | CPU ms per frame, v11 | v12 | frames per second, v11 | v12 | seconds to load, v11 | v12 |
|---:|---:|---:|---:|---:|---:|---:|
| 0 | 10.6 | 10.5 | 60.0 | 60.0 | 17.9 | 18.2 |
| 60 | 13.7 | 13.9 | 60.0 | 59.8 | 21.0 | 21.9 |
| 68 | 13.8 | 13.5 | 60.0 | 60.0 | 21.2 | 21.4 |
| 75 | 17.9 | 18.0 | 59.7 | 59.7 | 20.9 | 22.2 |

v12 needs 0.2 to 1.3 s more to load. The added time lies between the start of
the cx program and the first line of the game. The browser fetches and compiles
the larger `cx.wasm` in about 0.03 s more, and the first bake of the models
takes about 0.1 s more. Outside the browser, the new CX reads and checks the
source as fast as the old CX (1.24 s and 1.26 s). The cause of the other part
is not known.

## Save files

Each version keeps its save under a key of its own in the browser. A save of v11
therefore does not appear in v12.

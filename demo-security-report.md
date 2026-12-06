# Path traversal in resolveStaticPath allows arbitrary file read

## Summary
In `src/static.ts` lines 4-7, `resolveStaticPath(root, urlPath)` decodes the request path with `decodeURIComponent(urlPath)` and passes it directly into `join(root, decoded)` without checking that the resolved path stays inside `root`.

## Impact
An unauthenticated remote caller can read arbitrary files from the host filesystem (such as `/etc/passwd` or application secrets) via `readStaticFile`.

## Reproduction
```sh
curl --path-as-is http://localhost:3000/..%2f..%2fetc/passwd
```

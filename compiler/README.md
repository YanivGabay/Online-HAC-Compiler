# Compiler Service

Runs user-provided C/C++ code with GCC/G++ inside Rocky Linux 8. Exposes simple JSON APIs.

## Endpoints
- GET /config — { timeout, maxBuffer, compilers }
- POST /compile — { code, compiler, stdin } → { success, compilationOutput, programOutput?, error? }

## Safety Controls
- Execution timeout and output buffer caps (defaults: 5s, 50KB)
- Temporary files are cleaned after each request

## Dev
npm install
npm start

## Hardening (recommended before public use)
- Run as non-root, read-only FS with tmpfs work dir
- Drop capabilities, no-new-privileges
- Disable outbound network and set ulimits

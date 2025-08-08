# Online HAC Compiler

A web-based C/C++ compiler designed for Hadassah Academic College students. Provides a local/online environment similar to the college’s server toolchain.

## Architecture
- **Frontend** (React + TypeScript, Mantine, Monaco, Vite)
- **Backend API** (Node/Express): rate limiting, in-memory queue, proxy to compiler
- **Compiler Service** (Rocky Linux 8 + GCC/G++): compiles and runs code with time/output caps

## Features
- Modern UI with theme support
- Monaco editor with C/C++ syntax
- Queued compilation with status updates
- Dockerized dev/prod flows

## Getting Started
1) Clone
```bash
git clone https://github.com/YanivGabay/Online-HAC-Compiler.git
cd Online-HAC-Compiler
```

2) Development
```bash
docker compose up
```
Open `http://localhost:3000`.

3) Production (example)
```bash
docker compose -f docker-compose.prod.yml up -d --build
```

## Ports
- Frontend: 3000 (dev, Vite 5173) / 80 (prod)
- Backend: 3001
- Compiler: 3002

## Health Endpoints
- Backend: `GET /health`
- Compiler: `GET /config` (exposes timeout/maxBuffer/compilers)

## Configuration
- Frontend detects backend via `VITE_BACKEND_URL` or falls back to `http(s)://<host>:3001`.
- Backend connects to compiler at `http://compiler:3002` (Docker network). Body size limit applied. Queue capacity is in-memory.

## Branch Strategy
- `v2-dev`: active development
- `main`: production

## Security Notes (important)
- The compiler runs untrusted code. Before public exposure, harden the compiler container: run as non-root, read-only filesystem, drop capabilities, disable outbound network, apply strict ulimits and timeouts.

## Support
Love this project? Buy me pizza: `https://www.buymeacoffee.com/yanivga`

## Contributing
Issues and PRs are welcome.

— Built with ❤️ by Yaniv Gabay


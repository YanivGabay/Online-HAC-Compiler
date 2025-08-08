# Backend API

Express service that receives compile requests, queues them, and forwards to the compiler service.

## Endpoints
- `GET /health` — liveness
- `GET /config` — proxies compiler config
- `POST /compile` — body: `{ code, compiler: 'gcc'|'g++', stdin }` → returns `{ success, requestId }`
- `GET /status/:requestId` — returns queued/compiling/completed/failed + result

## Notes
- Rate-limited via `express-rate-limit` on `/compile`.
- Request body limit set to `100kb`.
- In-memory queue with configurable concurrency (future: env var).
- Completed/failed statuses are retained briefly and auto-cleaned.

## Dev
```bash
npm install
npm start
```

## Environment
- Talks to compiler at `http://compiler:3002` inside Docker.


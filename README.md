# Northwood Goods — Practice REST API Backend (Port 4000)

Standalone Express backend matching **Module 05 (API Testing with Postman)** slides 1:1. Students can run this locally and test every endpoint with real Postman.

## Quick Start

```bash
npm install
npm start
# Server runs at http://localhost:4000/api
```

- Reset in-memory demo data anytime: `POST http://localhost:4000/api/reset`
- Toggle seeded QA bugs off (to verify fixed responses): `SEEDED_BUGS=false npm start`
- Import `Northwood_API.postman_collection.json` into Postman for ready-made requests.

## Demo Credentials & Seeded Bugs
- **Customer:** `rahim@test.com` / `Pass@123` (Bearer token: `nw_tok_rahim_2026_demo`)
- **Admin:** `admin@northwood.test` / `Admin@123`
- **Partner API Key:** `x-api-key: nw-demo-key-2026`
- **`API-BUG-01`:** Wrong password on `POST /api/auth/login` returns `200 OK` with `{ "success": false, "error": "Invalid credentials" }` instead of `401 Unauthorized`.
- **`API-BUG-02`:** `POST /api/products` accepts negative price (`-500`) and returns `201 Created` instead of `400 Bad Request`.

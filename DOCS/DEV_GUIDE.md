# Development Guide

## Start backend

- Start Mongo (optional): `docker compose up -d mongo`
- Start backend: `cd server && npm run dev`

## Start frontend

- From repo root: `npm run dev` (or `npm run dev:all` to run both frontend + backend concurrently)

## Analytics & Events

- Events are published in-memory and persisted to Mongo when available.
- Analytics consumer ingests events in-memory and exposes endpoints:
  - `GET /api/enterprise/analytics/summary`
  - `GET /api/enterprise/analytics/trends?hours=24`
  - `GET /api/enterprise/analytics/heatmap`

## Tests (backend)

- Run from `server` folder: `npm test`

## Policy Engine

- The policy adapter will proxy to `POLICY_URL` if set; otherwise it uses a local rule fallback.


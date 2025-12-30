# Delivery partners live map

Overview
- New employer-facing page: `/employer/delivery-map`
- Shows live positions of delivery partners for an enterprise across India
- Hover markers to see status, confidence, and live tasks
- Heatmap layer (confidence/population) via `leaflet.heat`

Setup
1. Install new dependencies:
   - `react-leaflet`, `leaflet`, `leaflet.heat` and `@types/leaflet`
   Example (pnpm): `pnpm add react-leaflet leaflet leaflet.heat && pnpm add -D @types/leaflet`
2. Run dev server: `pnpm dev`

Development notes
- Mock data: `lib/mock-data.ts` exports `generateMockDeliveryPartners` and `sampleDeliveryPartners` used by API endpoints.
- API endpoints (mocked):
  - `GET /api/employer/delivery/list?enterpriseId=...` -> returns current snapshot
  - `GET /api/employer/delivery/stream?enterpriseId=...` -> SSE stream with initial and periodic `update` events

Client
- `components/ui/delivery-map.tsx` is a client component that consumes the SSE stream and renders the map using `react-leaflet`.
- Toggle heatmap via the UI and select enterprise from the small dropdown.

Security & production
- Endpoints currently use mocked data and **do not** enforce authentication. Replace with real DB queries and enforce authorization (ensure enterprise can only access their workers).
- Consider using WebSockets or a managed realtime service (Pusher, Ably, or WebSocket server) for scale.
- For many markers (>5k), use clustering or marker virtualization.

Next steps / improvements
- Add clustering for performance (e.g., `leaflet.markercluster`)
- Add filters: worker status, search by name, task filters, time window
- Add alert zones with geo-fenced polygons and confidence-based coloring
- Add unit/integration tests and e2e tests for SSE behavior

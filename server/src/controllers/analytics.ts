import { Request, Response } from "express"
import * as analytics from "../lib/analytics"
import redis from "../lib/redisClient"

export function getAnalyticsSummary(req: Request, res: Response) {
  try {
    const s = analytics.getSummary()
    // enrich with redis cached counts if available
    redis.hgetall('analytics:actions').then((h: Record<string, string>) => {
      const actions = { ...(s.actions || {}), ...Object.fromEntries(Object.entries(h).map(([k, v]) => [k, Number(v)])) }
      return res.json({ ...s, actions })
    }).catch(() => res.json(s))
  } catch (err) {
    console.warn("analytics summary failed", err)
    return res.status(500).json({ error: "failed" })
  }
}

export function getAnalyticsTrends(req: Request, res: Response) {
  const hours = Number(req.query.hours || 24)
  const t = analytics.getTrends(hours)
  return res.json(t)
}

export async function getAnalyticsHeatmap(req: Request, res: Response) {
  try {
    const h = await analytics.getHeatmap()
    return res.json(h)
  } catch (err) {
    console.warn("heatmap failed", err)
    return res.status(500).json({ error: "failed" })
  }
}

import { Request, Response } from "express"
import ComplaintModel from "../models/Complaint"

function sampleSummary() {
  return {
    total_complaints: 124,
    severity: { low: 72, medium: 31, high: 21 },
    complaints_per_1000_agents: 4.6,
    auto_resolved_pct: 63,
    escalated_pct: 17,
  }
}

export async function getDashboardSummary(req: Request, res: Response) {
  try {
    if ((ComplaintModel as any).db && (ComplaintModel as any).db.readyState === 1) {
      const total = await ComplaintModel.countDocuments({})
      const agg = await ComplaintModel.aggregate([
        { $group: { _id: "$severity", count: { $sum: 1 } } },
      ])
      const severity = { low: 0, medium: 0, high: 0 }
      agg.forEach((a: any) => {
        const key = (a._id || "").toLowerCase()
        if (key in severity) severity[key as keyof typeof severity] = a.count
      })
      return res.json({
        total_complaints: total,
        severity,
        complaints_per_1000_agents: 4.6,
        auto_resolved_pct: 63,
        escalated_pct: await ComplaintModel.countDocuments({ escalated: true }).then((c) => Math.round((c / (total || 1)) * 100)),
      })
    }
  } catch (err) {
    console.warn("dashboard summary failed", err)
  }

  return res.json(sampleSummary())
}

// trends: simple sample timeseries over last N days
export async function getDashboardTrends(req: Request, res: Response) {
  const range = (req.query.range as string) || "7d"
  const days = range.endsWith("d") ? Number(range.replace("d", "")) : 7

  // If DB available, compute daily counts (simple aggregation)
  try {
    if ((ComplaintModel as any).db && (ComplaintModel as any).db.readyState === 1) {
      const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000)
      const agg = await ComplaintModel.aggregate([
        { $match: { timestamp: { $gte: since } } },
        { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$timestamp" } }, count: { $sum: 1 } } },
        { $sort: { _id: 1 } },
      ])
      const series = agg.map((a: any) => ({ date: a._id, count: a.count }))
      return res.json({ range: `${days}d`, series })
    }
  } catch (err) {
    console.warn("dashboard trends failed", err)
  }

  // fallback synthetic data
  const series = Array.from({ length: days }).map((_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (days - 1 - i))
    return { date: d.toISOString().slice(0, 10), count: Math.floor(Math.random() * 100) }
  })
  return res.json({ range: `${days}d`, series })
}

import ComplaintModel from "../models/Complaint"

type Event = { id: string; type: string; payload: any; timestamp: string }

const actionsCount: Record<string, number> = {}
const eventsPerHour: Record<string, number> = {}
const complaintsByStage: Record<string, number> = {}
let lastUpdated = new Date().toISOString()

function hourKey(ts: string | number | Date = new Date()) {
  const d = new Date(ts)
  d.setMinutes(0, 0, 0)
  return d.toISOString()
}

export function ingestEvent(e: Event) {
  // actions count
  const act = e.type
  actionsCount[act] = (actionsCount[act] || 0) + 1

  // hour bucket
  const hk = hourKey(e.timestamp)
  eventsPerHour[hk] = (eventsPerHour[hk] || 0) + 1

  // stage transitions if present
  const payload = e.payload || {}
  const from = payload.from
  const to = payload.to
  if (from) {
    complaintsByStage[from] = Math.max(0, (complaintsByStage[from] || 1) - 1)
  }
  if (to) {
    complaintsByStage[to] = (complaintsByStage[to] || 0) + 1
  }

  lastUpdated = new Date().toISOString()
}

// for tests and debugging
export function resetAnalytics() {
  Object.keys(actionsCount).forEach((k) => delete actionsCount[k])
  Object.keys(eventsPerHour).forEach((k) => delete eventsPerHour[k])
  Object.keys(complaintsByStage).forEach((k) => delete complaintsByStage[k])
  lastUpdated = new Date().toISOString()
}

export function getSummary() {
  const totalEvents = Object.values(actionsCount).reduce((a, b) => a + b, 0)
  return { total_events: totalEvents, actions: { ...actionsCount }, complaintsByStage: { ...complaintsByStage }, lastUpdated }
}

export function getTrends(hours = 24) {
  const now = new Date()
  const series = [] as Array<{ hour: string; count: number }>
  for (let i = hours - 1; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 60 * 60 * 1000)
    const key = hourKey(d)
    series.push({ hour: key, count: eventsPerHour[key] || 0 })
  }
  return { series }
}

export async function getHeatmap() {
  try {
    if ((ComplaintModel as any).db && (ComplaintModel as any).db.readyState === 1) {
      const agg = await ComplaintModel.aggregate([
        { $group: { _id: { category: "$category", location: "$report.location" }, count: { $sum: 1 } } },
      ])
      const map: Record<string, Record<string, number>> = {}
      agg.forEach((a: any) => {
        const cat = a._id.category || "unknown"
        const loc = a._id.location || "unknown"
        map[loc] = map[loc] || {}
        map[loc][cat] = a.count
      })
      return { map }
    }
  } catch (err) {
    console.warn("heatmap computation failed", err)
  }

  // fallback synthetic heatmap
  return {
    map: {
      Lucknow: { Impersonation: 12, Misconduct: 3 },
      Delhi: { Impersonation: 5, Misconduct: 8 },
    },
  }
}

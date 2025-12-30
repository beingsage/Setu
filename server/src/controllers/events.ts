import { Request, Response } from "express"
import { listEvents } from "../lib/eventBus"

export async function getEvents(req: Request, res: Response) {
  try {
    // if EventModel available and DB connected, read persisted events
    const EventModel = require("../models/Event").default
    if (EventModel && (EventModel as any).db && (EventModel as any).db.readyState === 1) {
      const rows = await EventModel.find({}).sort({ timestamp: -1 }).limit(200).lean()
      return res.json({ events: rows })
    }
  } catch (err) {
    // fallback to in-memory
  }

  const events = listEvents()
  return res.json({ events })
}

export async function exportEvents(req: Request, res: Response) {
  const format = (req.query.format as string) || "json"
  try {
    let rows: any[] = []
    try {
      const EventModel = require("../models/Event").default
      if (EventModel && (EventModel as any).db && (EventModel as any).db.readyState === 1) {
        rows = await EventModel.find({}).sort({ timestamp: -1 }).limit(1000).lean()
      }
    } catch (e) {
      rows = require("../lib/eventBus").listEvents()
    }

    if (format === "csv") {
      res.setHeader("Content-Type", "text/csv")
      res.setHeader("Content-Disposition", `attachment; filename="events.csv"`)
      const header = "id,type,timestamp,payload"
      const lines = rows.map((r) => `${r.id},${r.type},${new Date(r.timestamp).toISOString()},"${JSON.stringify(r.payload).replace(/"/g, '""')}"`)
      return res.send([header, ...lines].join("\n"))
    }

    res.setHeader("Content-Type", "application/json")
    res.setHeader("Content-Disposition", `attachment; filename="events.json"`)
    return res.json({ events: rows })
  } catch (err) {
    console.warn("export events failed", err)
    return res.status(500).json({ error: "failed" })
  }
}

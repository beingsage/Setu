import { Request, Response } from "express"
import ComplaintModel from "../models/Complaint"
import AuditModel from "../models/Audit"
import crypto from "crypto"
import { evaluatePolicy } from "../lib/policy"
import { publish } from "../lib/eventBus"

const HMAC_KEY = process.env.AUDIT_HMAC_KEY || "dev-secret-key"

function signAudit(audit: any) {
  const h = crypto.createHmac("sha256", HMAC_KEY)
  h.update(JSON.stringify(audit))
  return h.digest("hex")
}

export async function listComplaints(req: Request, res: Response) {
  const { page = 1, limit = 10, severity, category, stage, agentRole, search } = req.query as any
  const query: any = {}
  if (severity) query.severity = severity
  if (category) query.category = category
  if (stage) query.stage = stage
  if (agentRole) query.agentRole = agentRole
  if (search) query.$or = [{ complaintId: { $regex: search, $options: "i" } }, { "report.comment": { $regex: search, $options: "i" } }]

  try {
    if ((ComplaintModel as any).db && (ComplaintModel as any).db.readyState === 1) {
      const docs = await ComplaintModel.find(query)
        .sort({ timestamp: -1 })
        .skip((Number(page) - 1) * Number(limit))
        .limit(Number(limit))
        .lean()
      const total = await ComplaintModel.countDocuments(query)
      const user = (req as any).user || { role: "guest" }
      const maskedDocs = (docs as any[]).map((d: any) => {
        const copy = { ...d }
        if (user.role !== "admin") copy.agentIdMasked = copy.agentIdMasked ? copy.agentIdMasked.replace(/.(?=.{2})/g, "*") : copy.agentIdMasked
        if (user.role === "analyst") delete copy.report
        return copy
      })
      return res.json({ items: maskedDocs, total })
    }
  } catch (err) {
    console.warn("DB query failed, falling back to sample data", err)
  }

  // Fallback sample data when DB is not available
  const sample: any[] = [
    {
      complaintId: "CMP-1001",
      category: "Impersonation",
      severity: "HIGH",
      agentIdMasked: "AGT-98XX",
      agentRole: "AePS Agent",
      verificationStatus: "FAILED",
      stage: "SUBMITTED",
      escalated: false,
      slaRemainingMinutes: 420,
    },
  ]
  // apply server-side filters to sample data
  const filtered = sample.filter((s: any) => {
    if (severity && s.severity !== severity) return false
    if (category && s.category !== category) return false
    if (stage && s.stage !== stage) return false
    if (agentRole && s.agentRole !== agentRole) return false
    if (search && !(s.complaintId.includes(search) || (s.report && s.report.comment && s.report.comment.includes(search)))) return false
    return true
  })
  return res.json({ items: filtered, total: filtered.length })
}

export async function getFilters(req: Request, res: Response) {
  try {
    if ((ComplaintModel as any).db && (ComplaintModel as any).db.readyState === 1) {
      const severities = await ComplaintModel.distinct("severity")
      const categories = await ComplaintModel.distinct("category")
      const stages = await ComplaintModel.distinct("stage")
      const agentRoles = await ComplaintModel.distinct("agentRole")
      return res.json({ severities, categories, stages, agentRoles })
    }
  } catch (err) {
    console.warn("filters query failed", err)
  }

  return res.json({ severities: ["LOW", "MEDIUM", "HIGH"], categories: ["Impersonation", "Misconduct"], stages: ["SUBMITTED", "ENTERPRISE_REVIEW", "ACTION_TAKEN"], agentRoles: ["AePS Agent", "Delivery Agent"] })
}

export async function getComplaint(req: Request, res: Response) {
  const { id } = req.params
  const doc = await ComplaintModel.findOne({ complaintId: id }).lean()
  if (!doc) return res.status(404).json({ error: "Not found" })
  // field-level masking based on role
  const user = (req as any).user || { role: "guest" }
  const masked: any = { ...doc }
  if (user.role !== "admin") {
    if (masked.agentIdMasked) masked.agentIdMasked = masked.agentIdMasked.replace(/.(?=.{2})/g, "*")
    // analysts should not see report details
    if (user.role === "analyst") delete masked.report
  }
  return res.json(masked)
}

export async function getTimeline(req: Request, res: Response) {
  const { id } = req.params
  try {
    if ((AuditModel as any).db && (AuditModel as any).db.readyState === 1) {
      const audit = await AuditModel.find({ complaintId: id }).sort({ timestamp: 1 }).lean()
      const timeline = audit.map((a: any) => ({ time: a.timestamp, actor: a.actor, action: a.action, payload: a.payload }))
      return res.json({ timeline })
    }
  } catch (err) {
    console.warn("timeline failed", err)
  }

  // fallback: derive timeline from in-memory sample or return empty
  return res.json({ timeline: [] })
}

export async function getAudit(req: Request, res: Response) {
  const { id } = req.params
  try {
    if ((AuditModel as any).db && (AuditModel as any).db.readyState === 1) {
      const audit = await AuditModel.find({ complaintId: id }).sort({ timestamp: 1 }).lean()
      return res.json({ audit })
    }
  } catch (err) {
    console.warn("audit fetch failed", err)
  }

  return res.json({ audit: [] })
}

export async function exportAudit(req: Request, res: Response) {
  const { id } = req.params
  const format = (req.query.format as string) || "json"
  try {
    const audit = await AuditModel.find({ complaintId: id }).sort({ timestamp: 1 }).lean()

    if (format === "pdf") {
      // generate a very simple PDF using pdfkit
      const PDFDocument = require("pdfkit")
      const doc = new PDFDocument()
      res.setHeader("Content-Type", "application/pdf")
      res.setHeader("Content-Disposition", `attachment; filename="${id}-audit.pdf"`)
      doc.pipe(res)
      doc.fontSize(14).text(`Audit for ${id}`, { underline: true })
      audit.forEach((a: any) => {
        doc.moveDown().fontSize(10).text(`${a.timestamp} | ${a.actor} | ${a.action}`)
        doc.fontSize(9).text(JSON.stringify(a.payload))
      })
      doc.end()
      return
    }

    res.setHeader("Content-Type", "application/json")
    res.setHeader("Content-Disposition", `attachment; filename="${id}-audit.json"`)
    return res.json({ audit })
  } catch (err) {
    console.warn("export audit failed", err)
    return res.status(500).json({ error: "Export failed" })
  }
}

export async function getLeaStatus(req: Request, res: Response) {
  const { id } = req.params
  try {
    // Attempt to fetch from complaint.report.leaStatus if stored
    const doc: any = await ComplaintModel.findOne({ complaintId: id }).lean()
    if (doc && doc.report && doc.report.leaStatus) return res.json({ lea: doc.report.leaStatus })
  } catch (err) {
    console.warn("lea fetch failed", err)
  }

  // fallback sample
  return res.json({ lea: { lea_reference_id: `LEA-${Math.floor(Math.random()*10000)}`, jurisdiction: "Lucknow", status: "UNDER_INVESTIGATION", escalated_at: new Date().toISOString() } })
}

export async function actionComplaint(req: Request, res: Response) {
  const { id } = req.params
  const { action, reason_code, comment, actor = "system" } = req.body

  let doc: any = null
  try {
    if ((ComplaintModel as any).db && (ComplaintModel as any).db.readyState === 1) {
      doc = await ComplaintModel.findOne({ complaintId: id })
    } else {
      // DB not connected; avoid hanging on mongoose queries
      doc = null
    }
  } catch (err) {
    console.warn("complaint lookup failed", err)
  }
  if (!doc) return res.status(404).json({ error: "Not found" })

  // Simple state machine rules
  const from = doc.stage
  let to: any = from

  // Policy evaluation: check if this action is allowed
  try {
    const decision = await evaluatePolicy(action, doc.toObject ? doc.toObject() : doc, (req as any).user)
    if (!decision || decision.allow === false) {
      const reason = decision && decision.reason ? decision.reason : "denied"
      return res.status(403).json({ error: "action not allowed", reason })
    }
  } catch (err) {
    console.warn("policy evaluation failed", err)
  }

  if (action === "ACKNOWLEDGE") {
    to = "ENTERPRISE_REVIEW"
  } else if (action === "TEMP_RESTRICT") {
    to = "ACTION_TAKEN"
  } else if (action === "ESCALATE") {
    to = "ESCALATED_TO_LEA"
    doc.escalated = true
    // attempt LEA escalation asynchronously (best-effort)
    try {
      const axios = require('axios')
      const LEA_URL = process.env.LEA_URL || 'http://localhost:5001/api/lea/escalate'
      axios.post(LEA_URL, { complaintId: id, payload: { from, to, reason_code, comment, jurisdiction: doc.report?.jurisdiction } }).then((r: any) => {
        // stash lea response into complaint.report.leaStatus
        try {
          doc.report = doc.report || {}
          doc.report.leaStatus = r.data
          doc.save().catch(() => {})
        } catch (e) {}
      }).catch(() => {})
    } catch (e) {
      // ignore LEA errors
    }
  } else if (action === "CLEAR") {
    to = "LEA_CLOSED"
  }

  doc.stage = to
  await doc.save()

  const audit = {
    complaintId: id,
    actor,
    action,
    payload: { reason_code, comment, from, to },
    timestamp: new Date().toISOString(),
  }

  // include policy decision if present
  try {
    const decision = await evaluatePolicy(action, doc.toObject ? doc.toObject() : doc, (req as any).user)
    if (decision) (audit as any).policy = decision
  } catch (e) {
    // ignore
  }

  const signature = signAudit(audit)
  await AuditModel.create({ ...audit, signature })

  // publish an event for downstream consumers / analytics
  try {
    publish("complaint.action", { complaintId: id, actor, action, from, to, reason_code })
  } catch (e) {
    console.warn("event publish failed", e)
  }

  return res.json({ ok: true, audit: { ...audit, signature } })
}

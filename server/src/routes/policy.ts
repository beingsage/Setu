import { Router } from "express"

const router = Router()

import ComplaintModel from "../models/Complaint"

// Evaluate escalation either by directly sending inputs or by complaintId lookup
router.post("/escalation/evaluate", async (req, res) => {
  const { category, verificationOutcome, reportsCount, slaBreach, complaintId } = req.body

  let local = { category, verificationOutcome, reportsCount, slaBreach }
  if (complaintId && (!category || !verificationOutcome)) {
      try {
      const doc: any = await ComplaintModel.findOne({ complaintId }).lean()
      if (doc) {
        local.category = local.category || doc.category
        local.verificationOutcome = local.verificationOutcome || doc.verificationStatus
        local.reportsCount = local.reportsCount || 1
        local.slaBreach = local.slaBreach || false
      }
    } catch (err) {
      console.warn("policy eval complaint lookup failed", err)
    }
  }

  // Simple rule-based evaluator for demo
  const escalate = (local.category === "Impersonation" && local.verificationOutcome === "FAILED") || (local.reportsCount || 0) >= 3 || local.slaBreach === true
  const jurisdiction = req.body.jurisdiction || "Unknown"

  res.json({ escalate, jurisdiction, reason: escalate ? "High risk" : "No escalation" })
})

export default router

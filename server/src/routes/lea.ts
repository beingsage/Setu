import { Router } from 'express'
import axios from 'axios'
import ComplaintModel from '../models/Complaint'

const router = Router()

// POST /api/lea/escalate - proxy/escalate to configured LEA (or internal mock)
router.post('/escalate', async (req, res) => {
  const { complaintId, payload } = req.body
  const LEA_URL = process.env.LEA_URL || 'http://localhost:5001/api/lea/escalate'
  try {
    const r = await axios.post(LEA_URL, { complaintId, payload }, { timeout: 5000 })
    // persist lea status to complaint if exists
    try {
      const doc = await ComplaintModel.findOne({ complaintId })
      if (doc) {
        doc.report = doc.report || {}
        doc.report.leaStatus = r.data
        await doc.save()
      }
    } catch (e) {
      // ignore persistence errors
    }
    return res.json({ ok: true, lea: r.data })
  } catch (err: any) {
    console.warn('LEA escalate failed', err && err.message ? err.message : err)
    return res.status(502).json({ error: 'lea_failed' })
  }
})

export default router

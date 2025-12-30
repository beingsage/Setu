import { Router } from "express"
import { listComplaints, getComplaint, actionComplaint, getFilters, getTimeline, getAudit, exportAudit, getLeaStatus } from "../controllers/complaints"
import { requireRole } from "../middleware/auth"

const router = Router()

router.get("/", listComplaints)
router.get("/filters", getFilters)
router.get("/:id/timeline", getTimeline)
router.get("/:id/audit", requireRole("analyst"), getAudit)
router.get("/:id/audit/export", requireRole("analyst"), exportAudit)
router.get("/:id/lea-status", getLeaStatus)
router.get("/:id", getComplaint)
router.post("/:id/actions", actionComplaint)

export default router

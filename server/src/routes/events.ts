import { Router } from "express"
import { getEvents, exportEvents } from "../controllers/events"
import { requireRole } from "../middleware/auth"

const router = Router()

router.get("/", getEvents)
router.get("/export", requireRole("admin"), exportEvents)

export default router

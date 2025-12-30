import { Router } from "express"
import { getDashboardSummary, getDashboardTrends } from "../controllers/dashboard"

const router = Router()

router.get("/summary", getDashboardSummary)
router.get("/trends", getDashboardTrends)

export default router

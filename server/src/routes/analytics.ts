import { Router } from "express"
import { getAnalyticsSummary, getAnalyticsTrends, getAnalyticsHeatmap } from "../controllers/analytics"

const router = Router()

router.get("/summary", getAnalyticsSummary)
router.get("/trends", getAnalyticsTrends)
router.get("/heatmap", getAnalyticsHeatmap)

export default router

import express from "express"
import cors from "cors"
import morgan from "morgan"
import dotenv from "dotenv"
import mongoose from "mongoose"
import bodyParser from "body-parser"
import complaintsRouter from "./routes/complaints"
import policyRouter from "./routes/policy"
import dashboardRouter from "./routes/dashboard"
import eventsRouter from "./routes/events"
import analyticsRouter from "./routes/analytics"
import leaRouter from "./routes/lea"
import { startKafkaConsumer } from "./lib/kafkaConsumer"
import { authMiddleware } from "./middleware/auth"

dotenv.config()

const app = express()
app.use(cors())
app.use(morgan("dev"))
app.use(bodyParser.json())

// API
// attach auth middleware for enterprise APIs
app.use(authMiddleware)
app.use("/api/enterprise/complaints", complaintsRouter)
app.use("/api/policy", policyRouter)
app.use("/api/enterprise/dashboard", dashboardRouter)
app.use("/api/enterprise/events", eventsRouter)
app.use("/api/enterprise/analytics", analyticsRouter)
app.use('/api/lea', leaRouter)

const PORT = process.env.PORT ? Number(process.env.PORT) : 4000
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/securegig"

async function start() {
  try {
    await mongoose.connect(MONGO_URI)
    console.log("Connected to MongoDB")
  } catch (err) {
    console.warn("MongoDB connection failed — falling back to in-memory DB", err)
  }

  // Basic env checks
  if (process.env.NODE_ENV === "production" && (!process.env.AUDIT_HMAC_KEY || process.env.AUDIT_HMAC_KEY === "dev-secret-key")) {
    console.warn("WARNING: Production startup without secure AUDIT_HMAC_KEY - audits will not be securely signed")
  }

  app.listen(PORT, () => {
    console.log(`Backend listening on http://localhost:${PORT}`)
  })

  // start background consumers (kafka -> redis / clickhouse)
  if (process.env.KAFKA_BOOTSTRAP_SERVERS) {
    startKafkaConsumer().catch((err) => console.warn('failed to start kafka consumer', err))
  }
}

start()

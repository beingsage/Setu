import mongoose from "mongoose"
import dotenv from "dotenv"
import ComplaintModel from "./models/Complaint"

dotenv.config()

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/securegig"

async function seed() {
  await mongoose.connect(MONGO_URI)
  console.log("Connected to Mongo for seeding")

  await ComplaintModel.deleteMany({})

  const sample = [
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
      report: { comment: "QR failed", reporter: { anonymous: true, jurisdiction: "Lucknow" } },
    },
    {
      complaintId: "CMP-1002",
      category: "Misconduct",
      severity: "MEDIUM",
      agentIdMasked: "AGT-12XX",
      agentRole: "Delivery Agent",
      verificationStatus: "PASSED",
      stage: "ENTERPRISE_REVIEW",
      escalated: false,
      slaRemainingMinutes: 120,
    },
  ]

  await ComplaintModel.insertMany(sample)
  console.log("Seeded complaints")
  process.exit(0)
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})

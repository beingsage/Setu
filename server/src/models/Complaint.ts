import mongoose, { Schema, Document } from "mongoose"

export type ComplaintStage =
  | "SUBMITTED"
  | "AUTO_TRIAGED"
  | "ENTERPRISE_REVIEW"
  | "ACTION_TAKEN"
  | "ESCALATED_TO_LEA"
  | "LEA_CLOSED"

export interface IComplaint extends Document {
  complaintId: string
  timestamp: Date
  category: string
  severity: string
  agentIdMasked: string
  agentRole: string
  verificationStatus: string
  stage: ComplaintStage
  escalated: boolean
  slaRemainingMinutes?: number
  report?: any
}

const ComplaintSchema: Schema = new Schema({
  complaintId: { type: String, required: true, unique: true },
  timestamp: { type: Date, default: Date.now },
  category: { type: String },
  severity: { type: String },
  agentIdMasked: { type: String },
  agentRole: { type: String },
  verificationStatus: { type: String },
  stage: { type: String, default: "SUBMITTED" },
  escalated: { type: Boolean, default: false },
  slaRemainingMinutes: { type: Number },
  report: { type: Schema.Types.Mixed },
})

export default mongoose.models.Complaint || mongoose.model<IComplaint>("Complaint", ComplaintSchema)

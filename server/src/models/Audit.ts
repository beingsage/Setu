import mongoose, { Schema, Document } from "mongoose"

export interface IAudit extends Document {
  complaintId: string
  actor: string
  action: string
  payload: any
  timestamp: Date
  signature: string
}

const AuditSchema: Schema = new Schema({
  complaintId: { type: String, required: true, index: true },
  actor: { type: String, required: true },
  action: { type: String, required: true },
  payload: { type: Schema.Types.Mixed },
  timestamp: { type: Date, default: Date.now },
  signature: { type: String },
})

export default mongoose.models.Audit || mongoose.model<IAudit>("Audit", AuditSchema)

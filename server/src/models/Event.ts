import mongoose, { Schema } from "mongoose"

const EventSchema = new Schema(
  {
    id: String,
    type: String,
    payload: Schema.Types.Mixed,
    timestamp: { type: Date, default: Date.now },
  },
  { timestamps: true }
)

const EventModel = mongoose.models.Event || mongoose.model("Event", EventSchema)
export default EventModel

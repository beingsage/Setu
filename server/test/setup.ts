import mongoose from "mongoose"

export async function connectTestDb() {
  const uri = process.env.MONGO_URI || "mongodb://localhost:27017/securegig_test"
  try {
    await mongoose.connect(uri)
  } catch (err) {
    // ignore - tests should be resilient when DB missing
  }
}

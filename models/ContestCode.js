import mongoose from 'mongoose'

const ContestCodeSchema = new mongoose.Schema({
  contestId: { type: String, required: true, index: true },
  code: { type: String, required: true, index: true },
  userName: String,
  userEmail: String,
  meta: Object,
  createdAt: { type: Date, default: Date.now }
})

export default mongoose.models.ContestCode || mongoose.model('ContestCode', ContestCodeSchema)

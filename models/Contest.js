import mongoose from 'mongoose'

const ContestSchema = new mongoose.Schema({
  contestId: { type: String, required: true, index: true, unique: true },
  name: String,
  startTime: String,
  endTime: String,
  status: String,
  url: String,
  // Remote URL (if available)
  bannerImage: String,
  coverImage: String,
  // Stored binary image data and MIME type
  bannerImageData: Buffer,
  bannerImageType: String,
  coverImageData: Buffer,
  coverImageType: String,
  raw: Object,
  updatedAt: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now }
})

export default mongoose.models.Contest || mongoose.model('Contest', ContestSchema)

import mongoose from "mongoose";

const TaskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subject: String,
  price: { type: Number, default: 0 },
  status: { type: String, default: "pending" },
  helperId: String,
  proofUrl: String,
  client: {
    fullName: String,
    email: String,
    cccd: String,
    mssv: String,
    lop: String,
    khoahoc: String,
    truong: String,
  },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Task || mongoose.model("Task", TaskSchema);

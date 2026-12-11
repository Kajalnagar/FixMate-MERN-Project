const mongoose = require("mongoose");
const complaintSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 100 },
  description: { type: String, required: true, trim: true, maxlength: 2000 },
  category: { type: String, required: true, enum: ["Network / Wi-Fi", "Cleanliness", "Classroom", "Washroom", "Electricity", "Water Supply", "Library", "Canteen", "Security", "Transport", "Other"] },
  priority: { type: String, enum: ["Low", "Medium", "High"], default: "Medium" },
  status: { type: String, enum: ["Pending", "In Progress", "Resolved", "Rejected"], default: "Pending" },
  student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  studentName: { type: String, required: true },
  adminResponse: { type: String, default: "" },
  resolvedAt: { type: Date, default: null }
}, { timestamps: true });
module.exports = mongoose.model("Complaint", complaintSchema);

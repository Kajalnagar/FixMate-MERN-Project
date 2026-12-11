const Complaint = require("../models/Complaint");

exports.stats = async (_req, res) => {
  const [total, pending, inProgress, resolved, rejected, highPriority] = await Promise.all([
    Complaint.countDocuments(), Complaint.countDocuments({ status: "Pending" }),
    Complaint.countDocuments({ status: "In Progress" }), Complaint.countDocuments({ status: "Resolved" }),
    Complaint.countDocuments({ status: "Rejected" }), Complaint.countDocuments({ priority: "High" })
  ]);
  res.json({ total, pending, inProgress, resolved, rejected, highPriority });
};

exports.list = async (req, res) => {
  const filter = {};
  if (["Pending", "In Progress", "Resolved", "Rejected"].includes(req.query.status)) filter.status = req.query.status;
  if (["Low", "Medium", "High"].includes(req.query.priority)) filter.priority = req.query.priority;
  if (req.query.category) filter.category = req.query.category;
  const complaints = await Complaint.find(filter).sort({ createdAt: -1 });
  res.json({ complaints });
};

exports.update = async (req, res) => {
  try {
    const { status, adminResponse } = req.body;
    if (status && !["Pending", "In Progress", "Resolved", "Rejected"].includes(status)) return res.status(400).json({ message: "Invalid status" });
    const update = {};
    if (status) {
      update.status = status;
      update.resolvedAt = status === "Resolved" ? new Date() : null;
    }
    if (typeof adminResponse === "string") update.adminResponse = adminResponse.trim().slice(0, 1000);
    const complaint = await Complaint.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true });
    if (!complaint) return res.status(404).json({ message: "Complaint not found" });
    res.json({ complaint });
  } catch (err) { res.status(400).json({ message: err.message }); }
};

const Complaint = require("../models/Complaint");

exports.create = async (req, res) => {
  try {
    const { title, description, category, priority } = req.body;
    if (!title?.trim() || !description?.trim() || !category) return res.status(400).json({ message: "Please complete all required fields" });
    const complaint = await Complaint.create({
      title: title.trim(), description: description.trim(), category, priority: priority || "Medium",
      student: req.user._id, studentName: req.user.name
    });
    res.status(201).json({ complaint });
  } catch (err) { res.status(400).json({ message: err.message || "Could not submit complaint" }); }
};

exports.mine = async (req, res) => {
  const complaints = await Complaint.find({ student: req.user._id }).sort({ createdAt: -1 });
  res.json({ complaints });
};

exports.one = async (req, res) => {
  const complaint = await Complaint.findById(req.params.id);
  if (!complaint) return res.status(404).json({ message: "Complaint not found" });
  if (req.user.role !== "admin" && complaint.student.toString() !== req.user._id.toString()) return res.status(403).json({ message: "Not allowed" });
  res.json({ complaint });
};

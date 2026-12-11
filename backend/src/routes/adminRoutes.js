const router = require("express").Router();
const { stats, list, update } = require("../controllers/adminController");
const { protect, adminOnly } = require("../middleware/auth");
router.use(protect, adminOnly);
router.get("/stats", stats);
router.get("/complaints", list);
router.patch("/complaints/:id", update);
module.exports = router;

const router = require("express").Router();
const { create, mine, one } = require("../controllers/complaintController");
const { protect } = require("../middleware/auth");
router.use(protect);
router.post("/", create);
router.get("/my", mine);
router.get("/:id", one);
module.exports = router;

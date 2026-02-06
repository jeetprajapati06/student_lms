const express = require("express");
const router = express.Router();

const { addAttendance, getAttendance } = require("../controllers/attendance");
const { protect } = require("../middleware/auth");
const { authorize } = require("../middleware/role");

router.post(
  "/add",
  protect,
  authorize("admin", "teacher"),
  addAttendance
);

router.get(
  "/view",
  protect,
  getAttendance
);

module.exports = router;

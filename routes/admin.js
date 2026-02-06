const express = require('express');
const router = express.Router();

const { dashboard  , assignClassesToTeacher} = require('../controllers/admin');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/role');

router.get('/dashboard', protect, authorize('admin'), dashboard);
router.post(
  "/assign-classes",
  protect,
  authorize("admin"),
  assignClassesToTeacher
);
module.exports = router;

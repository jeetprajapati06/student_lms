const express = require('express');
const router = express.Router();

const { dashboard ,techdel,facultyDashboard } = require('../controllers/faculty');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/role');

router.get(
  '/dashboard',
  protect,
  authorize('teacher', 'admin'),
  dashboard
);

router.put(

  '/:id',
  protect,
  authorize('admin'),
  techdel
);
router.get(
  '/faculty-dashboard',
  protect,
  authorize('teacher'),
  facultyDashboard
);


module.exports = router;

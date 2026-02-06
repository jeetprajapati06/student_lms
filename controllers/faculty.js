const User = require('../models/user');
const dashboard = async (req, res) => {
  try {

    res.status(200).json({
      success: true,
      message: 'Welcome to Teacher Dashboard 🧑‍🏫',
      teacher: req.user
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const techdel = async (req, res) => {
  try {
    const teacherId = req.params.id;
    const teacher = await User.findById(teacherId);

    if(!teacher){
      return res.status(404).json({ message: 'Teacher not found' });
    }

    teacher.isactive = false;
    await teacher.save();

    res.status(200).json({
      success: true,
      message: 'Teacher deleted successfully'
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const facultyDashboard = async (req, res) => {
    try {
    const teacher = await User.findById(req.user.id);
    const students = await User.find({
      className:  teacher.assignedClasses,
      role: 'student'
    });
    res.json({
      teacher: teacher.name,
      classes: teacher.assignedClasses,
      students
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { dashboard,techdel , facultyDashboard };

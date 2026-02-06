const User = require("../models/user");

const dashboard = async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      admin: req.user
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const assignClassesToTeacher = async (req, res) => {
  try {
    const { teacherId, classes } = req.body;

    const teacher = await User.findById(teacherId);

    if (!teacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    teacher.assignedClasses = classes;
    await teacher.save();

    res.status(200).json({
      success: true,
      message: "Classes assigned successfully"
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { dashboard, assignClassesToTeacher };

const Attendance = require("../models/attendance");

exports.addAttendance = async (req, res) => {
  try {
    const { studentId, status } = req.body;

    const attendance = new Attendance({
      student: studentId,
      status
    });

    await attendance.save();

    res.status(201).json({
      message: "Attendance added"
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET Attendance WITH PERCENTAGE
exports.getAttendance = async (req, res) => {
  try {

    // Student sirf apni attendance dekhe
    const records = await Attendance.find({
      student: req.user.id
    });

    const totalDays = records.length;

    const presentDays = records.filter(
      (r) => r.status === "present"
    ).length;

    const percentage =
      totalDays === 0
        ? 0
        : ((presentDays / totalDays) * 100).toFixed(2);

    res.json({
      totalDays,
      presentDays,
      percentage: `${percentage}%`
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

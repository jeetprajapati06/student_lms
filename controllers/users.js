const User = require('../models/user');
const bcrypt = require('bcryptjs');
const generateToken = require('../utils/token');

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: 'Student already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const student = await User.create({
      name,
      email,
      password: hashedPassword,
      role: 'student'
    });

    res.status(201).json({
      token: generateToken(student._id),
      student
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const student = await User.findOne({ email, role: 'student' });
    if (!student) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const match = await bcrypt.compare(password, student.password);
    if (!match) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    res.status(200).json({
      token: generateToken(student._id)
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAll = async (req, res) => {
  try {
    const students = await User.find({ role: 'student' }).select('-password');

    res.status(200).json({
      success: true,
      count: students.length,
      students
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const dashboard = async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      student: req.user
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const studel = async (req, res) => {
  try {
    const studentId = req.params.id;
    const student = await User.findById(studentId);

    if(!student){
      return res.status(404).json({ message: 'Student not found' });
    }

    student.isactive = false;
    await student.save();

    res.status(200).json({
      success: true,
      message: 'Student deleted successfully'
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


module.exports = { register, login, getAll, dashboard, studel };
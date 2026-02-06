const express = require('express');
const db = require('./config/db');
const dotenv = require('dotenv');
dotenv.config();

const authRoutes = require('./routes/auth');
const usersRoutes = require('./routes/users');
const facultyRoutes = require('./routes/faculty');
const adminRoutes = require('./routes/admin');
const classesRoutes = require('./routes/classes');
const subjectRoutes = require('./routes/subject');
const attendanceRoutes = require('./routes/attendance');


const app = express();
const PORT = process.env.PORT || 5001;

db();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send('Welcome to Student LMS');
});

app.use('/api/auth', authRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/faculty', facultyRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/classes', classesRoutes);
app.use('/api/subjects', subjectRoutes);
app.use('/api/attendance', attendanceRoutes);

const authroutes = require('./routes/auth');
app.use ('/api/auth', authroutes);
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

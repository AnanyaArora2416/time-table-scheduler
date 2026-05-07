const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const connectDB = require('../config/db');
const User = require('../models/User');

dotenv.config();
connectDB();

const seedAdmin = async () => {
  try {
    const exists = await User.findOne({ email: 'admin@college.com' });
    if (exists) {
      console.log('Admin already exists');
      process.exit();
    }

    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash('admin123', salt);

    const admin = new User({
      name: 'Coordinator',
      email: 'admin@college.com',
      password: hashed,
      role: 'Admin'
    });

    await admin.save();
    console.log('Admin created: admin@college.com / admin123');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedAdmin();

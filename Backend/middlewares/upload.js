const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Ensure folders exist
const teacherDir = path.join(__dirname, "..", "uploads", "teacher");
const studentDir = path.join(__dirname, "..", "uploads", "student");

if (!fs.existsSync(teacherDir)) fs.mkdirSync(teacherDir, { recursive: true });
if (!fs.existsSync(studentDir)) fs.mkdirSync(studentDir, { recursive: true });

// Clean filename (replace spaces)
const safeFilename = (name) => {
  return Date.now() + "-" + name.replace(/ /g, "_");
};

const teacherStorage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, teacherDir),
  filename: (req, file, cb) => cb(null, safeFilename(file.originalname))
});

const studentStorage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, studentDir),
  filename: (req, file, cb) => cb(null, safeFilename(file.originalname))
});

exports.teacherUpload = multer({ storage: teacherStorage });
exports.studentUpload = multer({ storage: studentStorage });

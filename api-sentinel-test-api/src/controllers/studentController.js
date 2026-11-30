const studentService = require('../services/studentService');

function getStudents(req, res) {
  res.status(200).json(studentService.getAll());
}

function getStudentById(req, res) {
  const student = studentService.getById(Number(req.params.id));
  if (!student) {
    return res.status(404).json({ message: 'Student not found' });
  }
  return res.status(200).json(student);
}

function createStudent(req, res) {
  const { name, course } = req.body;
  if (!name || !course) {
    return res.status(400).json({ message: 'name and course are required' });
  }
  const student = studentService.create({ name, course });
  return res.status(201).json(student);
}

module.exports = { getStudents, getStudentById, createStudent };

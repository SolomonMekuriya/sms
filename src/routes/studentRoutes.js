const express = require('express');

const router = express.Router();

const studentController =
    require('../controllers/studentController');

// GET all students
router.get('/', studentController.getStudents);

// GET student by ID
router.get('/:id', studentController.getStudentById);

// POST new student
router.post('/', studentController.addStudent);

// DELETE student
router.delete('/:id', studentController.deleteStudent);

module.exports = router;
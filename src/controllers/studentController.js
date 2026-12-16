let students = [
    {
        id: 1,
        name: "Solomon",
        department: "Software Engineering",
        year: 3
    },
    {
        id: 2,
        name: "Abebe",
        department: "Computer Science",
        year: 2
    }
];

// Get all students
exports.getStudents = (req, res) => {
    res.json(students);
};

// Get student by ID
exports.getStudentById = (req, res) => {

    const id = parseInt(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json(student);
};

// Add new student
exports.addStudent = (req, res) => {

    const newStudent = {
        id: students.length + 1,
        name: req.body.name,
        department: req.body.department,
        year: req.body.year
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
};

// Delete student
exports.deleteStudent = (req, res) => {

    const id = parseInt(req.params.id);

    students = students.filter(s => s.id !== id);

    res.json({
        message: "Student deleted successfully"
    });
};
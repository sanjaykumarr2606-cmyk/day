const express = require("express");

const app = express();
const PORT = 3000;

// Middleware to read JSON data
app.use(express.json());

// In-memory student data
let students = [
    {
        id: 1,
        name: "Sanjay Kumar",
        usn: "4SF25CI141",
        age: 19,
        dateOfBirth: "2007-01-15",
        course: "AIML",
        year: 2,
        hobbies: ["Coding", "Reading"]
    }
];


app.get("/students", (req, res) => {
    res.status(200).json(students);
});


app.get("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const student = students.find(student => student.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.status(200).json(student);
});

app.post("/students", (req, res) => {
    const { name, usn, age, dateOfBirth, course, year, hobbies } = req.body;

    if (!name || !usn || !age || !dateOfBirth || !course || !year || !hobbies) {
        return res.status(400).json({
            message: "All student details are required"
        });
    }

    const newStudent = {
        id: students.length + 1,
        name,
        usn,
        age,
        dateOfBirth,
        course,
        year,
        hobbies
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});

app.put("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const studentIndex = students.findIndex(student => student.id === id);

    if (studentIndex === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const { name, usn, age, dateOfBirth, course, year, hobbies } = req.body;

    if (!name || !usn || !age || !dateOfBirth || !course || !year || !hobbies) {
        return res.status(400).json({
            message: "All student details are required"
        });
    }

    students[studentIndex] = {
        id,
        name,
        usn,
        age,
        dateOfBirth,
        course,
        year,
        hobbies
    };

    res.status(200).json({
        message: "Student updated successfully",
        student: students[studentIndex]
    });
});


app.delete("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const studentIndex = students.findIndex(student => student.id === id);

    if (studentIndex === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const deletedStudent = students.splice(studentIndex, 1);

    res.status(200).json({
        message: "Student deleted successfully",
        student: deletedStudent[0]
    });
});


app.listen(3000, () => {
    console.log(`Server running at http://localhost:3000`);
});

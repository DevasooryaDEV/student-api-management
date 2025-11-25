const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const router = express.Router();

const studentsFilePath = path.join(__dirname, '../data/students.json');

// Helper function to read students from file
async function readStudents() {
    try {
        const data = await fs.readFile(studentsFilePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        // If file doesn't exist, return empty array
        if (error.code === 'ENOENT') {
            return [];
        }
        throw error;
    }
}

// Helper function to write students to file
async function writeStudents(students) {
    await fs.writeFile(studentsFilePath, JSON.stringify(students, null, 2));
}

// GET all students
router.get('/', async (req, res) => {
    try {
        const students = await readStudents();
        res.json(students);
    } catch (error) {
        console.error('Error reading students:', error);
        res.status(500).json({ error: 'Failed to retrieve students' });
    }
});

// POST new student
router.post('/', async (req, res) => {
    try {
        const { name, age, course, year, status } = req.body;

        // Validation
        if (!name || !course || !year) {
            return res.status(400).json({ 
                error: 'Name, course, and year are required fields' 
            });
        }

        if (!age || isNaN(age) || age <= 0) {
            return res.status(400).json({ 
                error: 'Age must be a number greater than 0' 
            });
        }

        // Read existing students
        const students = await readStudents();

        // Create new student
        const newStudent = {
            id: Date.now(),
            name: name.trim(),
            age: parseInt(age),
            course: course.trim(),
            year: year.trim(),
            status: status || 'active'
        };

        // Add to students array
        students.push(newStudent);

        // Write back to file
        await writeStudents(students);

        res.status(201).json(newStudent);
    } catch (error) {
        console.error('Error adding student:', error);
        res.status(500).json({ error: 'Failed to add student' });
    }
});

module.exports = router;
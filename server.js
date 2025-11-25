const express = require('express');
const cors = require('cors');
const studentRoutes = require('./routes/students');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// FIX: Added forward slash before 'api/students'
app.use('/api/students', studentRoutes);

app.get('/', (req, res) => {
    res.json({
        message: 'Student Management API',
        endpoints: {
            'GET /api/students': 'Get all students',
            'POST /api/students': 'Post new student'
        }
    });
});

app.listen(PORT, () => {
    console.log(`Server running on PORT ${PORT}`);
});

module.exports = app;
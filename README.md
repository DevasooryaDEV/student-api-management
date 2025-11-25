# Student Management API

A RESTful API for managing student records, deployed on Render.

## Local Development

1. Clone the repository
2. Install dependencies: `npm install`
3. Start development server: `npm run dev`
4. Server runs on http://localhost:3000

## Deployed API URL

https://student-api-yourname.onrender.com

## API Endpoints

### GET /api/students
Retrieve all students

**Response:**
```json
[
  {
    "id": "123456789",
    "name": "John Doe",
    "age": 20,
    "course": "Computer Science",
    "year": "2023",
    "status": "active"
  }
]
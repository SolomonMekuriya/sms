const express = require('express');

const app = express();

// Middleware
app.use(express.json());

// Import routes
const studentRoutes = require('./routes/studentRoutes');

// Use routes
app.use('/api/students', studentRoutes);

// Home route
app.get('/', (req, res) => {
    res.send('Welcome to Student Management System API');
});

// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
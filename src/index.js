import express from 'express';
import mongoose from 'mongoose';
import studentRoutes from './modules/student/student.routes.js';

const app = express();

// Database Connection
await mongoose.connect('mongodb://127.0.0.1:27017/school').then(() => {
     console.log("MongoDB Connected");
}).catch((err) => {
     console.log("Connection Error:", err);
});

// Middleware
app.use(express.json());

// Routes
app.use('/api', studentRoutes);

// Start Server
app.listen(4300, () => {
     console.log("Server is running on port 4300");
});
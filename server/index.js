import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import { register, login, getUserProfile } from './controllers/authController.js';

dotenv.config();
const app = express();

app.use(cors()); 
app.use(express.json());

app.use((req, res, next) => {
    console.log(`[${new Date().toLocaleString()}] ${req.method} to ${req.url}`);
    console.log('Body:', req.body); 
    next();
});

mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log("MongoDB Connected (Vulnerable DB)"))
    .catch(err => console.log("DB Connection Error:", err));

app.post('/auth/register', register);
app.post('/auth/login', login);

app.get('/api/user/:id', getUserProfile);

app.use((err, req, res, next) => {
    console.error("SERVER ERROR:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
});

const PORT = process.env.PORT || 5001; 
app.listen(PORT, () => console.log(`Vulnerable server running on port ${PORT}`));
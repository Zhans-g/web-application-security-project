import User from "../models/user.js";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const user = await User.create({ name, email, password });
        res.status(201).json({ message: "User registered", user });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
};

export const login = async (req, res) => {
    try {
        let { email, password } = req.body;

        if (typeof email === 'string' && email.startsWith('{')) {
            try { email = JSON.parse(email); } catch (e) {}
        }
        if (typeof password === 'string' && password.startsWith('{')) {
            try { password = JSON.parse(password); } catch (e) {}
        }

        const user = await User.findOne({ email, password });

        if (!user) {
            return res.status(401).json({ error: "Invalid credentials" });
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret');
        
        res.json({ message: "Login successful", token, user });
    } catch (e) {
        console.error("Ошибка на сервере:", e.message);
        res.status(500).json({ error: "Server error", details: e.message });
    }
};

export const getUserProfile = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findById(id);
        if (!user) return res.status(404).json({ error: "User not found" });
        
        res.json({ id: user._id, name: user.name, email: user.email });
    } catch (e) {
        res.status(500).json({ error: "Server error" });
    }
};
import User from "../models/user.js";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const user = await User.create({ name, email, password });
        res.status(201).json({ message: "User registered (vulnerable mode)", user });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        console.log("--- Login Attempt ---");
        console.log("Email from request:", email);
        console.log("Password from request:", password);

        const user = await User.findOne({ email, password });

        if (!user) {
            console.log("Result: User NOT found");
            return res.status(401).json({ error: "Invalid credentials" });
        }

        console.log("Result: SUCCESS! User found:", user.email);

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret');
        res.json({ message: "Login successful", token, user });
    } catch (e) {
        console.error("CRITICAL SERVER ERROR:", e.message);
        res.status(500).json({ error: "Server error", details: e.message });
    }
};
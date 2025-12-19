import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const AccountPage = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });

    const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        const res = await axios.post('http://localhost:5001/auth/login', formData);
        alert("Login successful!");
        console.log(res.data);
    } catch (err) {
        alert("Invalid credentials or server error");
    }
    };

    return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900">
    <form onSubmit={handleSubmit} className="p-10 bg-white shadow-xl rounded-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">Login</h2>
        
        <div className="space-y-4">
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input 
            type="email" 
            placeholder="Enter your email" 
            className="w-full p-2 border-2 border-slate-300 rounded-md text-black focus:border-blue-500 focus:outline-none transition-all"
            onChange={(e) => setFormData({...formData, email: e.target.value})} 
            required
            />
        </div>
        
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input 
            type="password" 
            placeholder="••••••••" 
            className="w-full p-2 border-2 border-slate-300 rounded-md text-black focus:border-blue-500 focus:outline-none transition-all"
            onChange={(e) => setFormData({...formData, password: e.target.value})} 
            required
            />
        </div>

        <button className="bg-black text-white font-bold py-2 px-4 w-full rounded hover:bg-gray-800 transition-colors mt-2">
            Login
        </button>
        </div>

        <p className="mt-4 text-center text-sm text-gray-600">
        New here? <Link to="/register" className="text-blue-600 underline">Create an account</Link>
        </p>
    </form>
    </div>
);
};

export default AccountPage;
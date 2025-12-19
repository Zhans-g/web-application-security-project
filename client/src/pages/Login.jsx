import React, { useState } from 'react';
import axios from 'axios';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5001/auth/login', { email, password });
            alert("Logged in! Token: " + res.data.token);
            localStorage.setItem('token', res.data.token); 
        } catch (err) {
            alert("Login failed: " + (err.response?.data?.message || "Server error"));
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900 px-4">
            <form onSubmit={handleLogin} className="p-8 bg-white shadow-2xl rounded-2xl border border-gray-200 w-full max-w-md">
                <h2 className="text-3xl font-extrabold mb-6 text-gray-900 text-center">Welcome Back</h2>
                
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
                        <input 
                            type="text" 
                            placeholder="email@example.com" 
                            className="w-full p-3 border-2 border-gray-300 rounded-xl text-black focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all" 
                            onChange={(e) => setEmail(e.target.value)} 
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
                        <input 
                            type="password" 
                            placeholder="••••••••" 
                            className="w-full p-3 border-2 border-gray-300 rounded-xl text-black focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all" 
                            onChange={(e) => setPassword(e.target.value)} 
                        />
                    </div>

                    <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 w-full rounded-xl shadow-lg transform active:scale-95 transition-all mt-4">
                        Sign In
                    </button>
                </div>

                <p className="mt-6 text-center text-sm text-gray-500">
                    Don't have an account? <a href="/register" className="text-blue-600 hover:underline font-bold">Create one</a>
                </p>
            </form>
        </div>
    );
}

export default Login;
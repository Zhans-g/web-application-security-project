import React, { useState } from 'react';
import axios from 'axios';

function Register() {
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5001/auth/register', formData);
            
            localStorage.setItem('userName', formData.name); 
            
            alert(res.data.message);
            
            window.location.href = '/profile'; 
        } catch (err) {
            alert("Error during registration: " + (err.response?.data?.error || "Server error"));
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900 px-4">
            <form onSubmit={handleSubmit} className="p-10 bg-white shadow-2xl rounded-2xl w-full max-w-md">
                <h2 className="text-3xl font-bold mb-8 text-gray-800 text-center">Create Account</h2>
                
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                        <input 
                            type="text" 
                            placeholder="John Doe" 
                            className="border-2 border-gray-300 p-3 w-full rounded-xl text-black focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all" 
                            onChange={(e) => setFormData({...formData, name: e.target.value})} 
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input 
                            type="email" 
                            placeholder="email@example.com" 
                            className="border-2 border-gray-300 p-3 w-full rounded-xl text-black focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all" 
                            onChange={(e) => setFormData({...formData, email: e.target.value})} 
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                        <input 
                            type="password" 
                            placeholder="••••••••" 
                            className="border-2 border-gray-300 p-3 w-full rounded-xl text-black focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all" 
                            onChange={(e) => setFormData({...formData, password: e.target.value})} 
                            required
                        />
                    </div>

                    <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 w-full rounded-xl transition duration-200 transform active:scale-95 shadow-lg mt-4">
                        Register
                    </button>
                </div>

                <p className="mt-6 text-center text-sm text-gray-600">
                    Already have an account? <a href="/login" className="text-blue-600 hover:underline font-bold">Log In</a>
                </p>
            </form>
        </div>
    );
}

export default Register;
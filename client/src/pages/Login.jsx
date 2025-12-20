import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; 

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate(); 

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5001/auth/login', { email, password });
            
            console.log("Response from server:", res.data); 

            if (res.data.user && res.data.user._id) {
                localStorage.setItem('token', res.data.token);
                
                const userId = res.data.user._id;
                alert("Login Successful!");
                
                navigate(`/profile/${userId}`); 
            } else {
                alert("User ID not found in server response");
            }
            
        } catch (err) {
            console.error("Login Error:", err);
            alert("Login failed: " + (err.response?.data?.error || "Server error"));
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900 px-4 text-black">
            <form onSubmit={handleLogin} className="p-8 bg-white shadow-2xl rounded-2xl border border-gray-200 w-full max-w-md">
                <h2 className="text-3xl font-extrabold mb-6 text-gray-900 text-center">Welcome Back</h2>
                
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
                        <input 
                            type="text" 
                            className="w-full p-3 border-2 border-gray-300 rounded-xl text-black focus:border-[#002c5f] focus:ring-2 focus:ring-blue-100 outline-none transition-all" 
                            onChange={(e) => setEmail(e.target.value)} 
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
                        <input 
                            type="password" 
                            className="w-full p-3 border-2 border-gray-300 rounded-xl text-black focus:border-[#002c5f] focus:ring-2 focus:ring-blue-100 outline-none transition-all" 
                            onChange={(e) => setPassword(e.target.value)} 
                        />
                    </div>

                    <button className="bg-[#002c5f] hover:bg-[#001d3d] text-white font-bold py-3 w-full rounded-xl shadow-lg transform active:scale-95 transition-all mt-4">
                        Sign In
                    </button>
                </div>
            </form>
        </div>
    );
}

export default Login;
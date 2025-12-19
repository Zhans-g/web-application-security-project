import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ProfilePage = () => {
const [user, setUser] = useState(null);

useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
    setUser({ name: "User" }); 
    }
}, []);

return (
    <div className="min-h-screen bg-slate-900 text-white p-10">
    <div className="max-w-2xl mx-auto bg-slate-800 p-8 rounded-xl shadow-2xl">
        <h1 className="text-3xl font-bold mb-4">Welcome to your Profile</h1>
        
        <p className="text-xl">
            Hello, <span dangerouslySetInnerHTML={{ __html: localStorage.getItem('userName') || 'Guest' }} />!
        </p>
        
        <button 
            onClick={() => { localStorage.clear(); window.location.href = '/login'; }}
            className="mt-6 bg-red-500 px-4 py-2 rounded font-bold"
        >
            Logout
        </button>
        </div>
    </div>
);
};

export default ProfilePage;
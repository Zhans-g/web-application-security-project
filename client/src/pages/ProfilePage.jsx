import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const ProfilePage = () => {
    const { id } = useParams(); 
    const [userData, setUserData] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await axios.get(`http://localhost:5001/api/user/${id}`);
                setUserData(res.data);
            } catch (err) {
                console.error("Fetch error:", err);
                setError("Пользователь не найден");
            }
        };

        if (id) fetchUser();
    }, [id]);

    if (error) return <div className="pt-24 text-center text-red-500">{error}</div>;
    if (!userData) return <div className="pt-24 text-center">Загрузка данных...</div>;

    return (
        <div className="pt-24 min-h-screen bg-slate-100 flex items-center justify-center">
            <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border-t-8 border-[#002c5f]">
                <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">User Profile</h1>
                <div className="space-y-4">
                    <div className="border-b pb-2">
                        <span className="text-gray-500 text-sm">Name</span>
                        <p className="text-lg font-semibold text-black">{userData.name}</p>
                    </div>
                    <div className="border-b pb-2">
                        <span className="text-gray-500 text-sm">Email</span>
                        <p className="text-lg font-semibold text-black">{userData.email}</p>
                    </div>
                    <div className="mt-6">
                        <span className="text-gray-400 text-[10px] font-mono uppercase">Internal ID: {userData.id}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
import React from "react";
import { Link } from "react-router-dom";

import heroBg from "../assets/about_hyundai.jpg";
import repairImg from "../assets/repairHyundai.jpeg";
import serviceWorkImg from "../assets/service-work.jpg";
import toImg from "../assets/toHyundai.webp";

const HomePages = () => {
    return (
        <div className="min-h-screen bg-white">
            <section className="relative h-[70vh] flex items-center justify-center text-white">
                <div className="absolute inset-0 z-0">
                    <img 
                        src={heroBg} 
                        alt="Hero" 
                        className="w-full h-full object-cover brightness-50" 
                    />
                </div>
                <div className="relative z-10 text-center px-4">
                    <h1 className="text-5xl font-bold mb-4">Инновации в каждой детали</h1>
                    <p className="text-lg mb-8 text-gray-200">Официальный сервис и поддержка 24/7</p>
                    <Link to="/register" className="bg-[#002c5f] hover:bg-blue-800 px-8 py-3 rounded text-white font-bold transition-all">
                        Записаться
                    </Link>
                </div>
            </section>

            {/* Блок услуг */}
            <section className="py-20 container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-16 text-[#002c5f]">Наши услуги</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {[
                        { title: 'Техническое обслуживание', img: repairImg },
                        { title: 'Диагностика систем', img: serviceWorkImg },
                        { title: 'Кузовной ремонт', img: toImg }
                    ].map((service, i) => (
                        <div key={i} className="group overflow-hidden rounded-xl shadow-md border border-gray-100 hover:shadow-2xl transition-all">
                            <div className="h-48 overflow-hidden">
                                <img 
                                    src={service.img} 
                                    alt={service.title} 
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                                />
                            </div>
                            <div className="p-6 bg-white text-center">
                                <h3 className="font-bold text-lg text-[#002c5f]">{service.title}</h3>
                                <p className="text-gray-600 mt-2 text-sm">Гарантируем использование только оригинальных запчастей.</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default HomePages;
import React from 'react';
import { Link } from "react-router-dom";
import logo from "../assets/hyundai-img.png";

const Header = () => {
    return (
        <header className="bg-[#002c5f] text-white shadow-lg fixed w-full z-50 top-0">
            <div className="container mx-auto flex justify-between items-center p-4">
                <Link to="/" className="flex items-center space-x-2">
                    <img src={logo} alt="Logo" className="h-8 w-auto brightness-0 invert" />
                    <span className="text-xl font-bold tracking-tighter italic">HYUNDAI</span>
                </Link>

                <nav className="hidden lg:flex space-x-8 text-xs font-bold uppercase tracking-widest">
                    <Link to="/services" className="hover:text-blue-300 transition-colors">Сервисы</Link>
                    <Link to="/models" className="hover:text-blue-300 transition-colors">Модели</Link>
                    <Link to="/about-us" className="hover:text-blue-300 transition-colors">О нас</Link>
                </nav>

                <div className="flex items-center space-x-6">
                    <Link 
                        to="/login" 
                        className="text-sm font-bold text-white hover:text-blue-300 transition-colors"
                    >
                        Вход
                    </Link>
                    
                    <Link 
                        to="/register" 
                        className="bg-white text-[#002c5f] px-6 py-2 text-sm font-bold rounded hover:bg-gray-100 transition-all shadow-md"
                    >
                        Регистрация
                    </Link>
                </div>
            </div>
        </header>
    );
};

export default Header;
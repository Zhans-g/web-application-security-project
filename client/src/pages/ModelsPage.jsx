import React from 'react';

import tucsonImg from "../assets/hyundai-tuscon.webp";
import elantraImg from "../assets/hyundai-elentra.jpg";
import palisadeImg from "../assets/palisade.png";
import sonataImg from "../assets/hyundai-sonata.jpg";

const ModelsPage = () => {
    const cars = [
        { name: "Hyundai TUCSON", price: "от 15 000 000 ₸", img: tucsonImg },
        { name: "Hyundai ELANTRA", price: "от 10 000 000 ₸", img: elantraImg },
        { name: "Hyundai PALISADE", price: "от 25 000 000 ₸", img: palisadeImg },
        { name: "Hyundai SONATA", price: "от 13 000 000 ₸", img: sonataImg }
    ];

    return (
        <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
            <div className="container mx-auto px-4">
                <h1 className="text-4xl font-bold text-[#002c5f] mb-12 text-center italic uppercase tracking-tighter">
                    Модельный ряд
                </h1>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {cars.map((car, index) => (
                        <div key={index} className="bg-white rounded-lg overflow-hidden shadow-lg border border-gray-200">
                            <div className="h-48 bg-gray-200 overflow-hidden flex items-center justify-center">
                                <img 
                                    src={car.img} 
                                    alt={car.name} 
                                    className="w-full h-full object-cover hover:scale-105 transition-all duration-300" 
                                />
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-800">{car.name}</h3>
                                <p className="text-[#000080] font-semibold mt-2">{car.price}</p>
                                <button className="mt-4 w-full py-2 border border-[#002c5f] text-[#fff] font-bold rounded hover:bg-[#002c5f] hover:text-white transition-all">
                                    Подробнее
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ModelsPage;
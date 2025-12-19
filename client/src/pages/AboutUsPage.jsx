import React from 'react';
import aboutImage from "../assets/hyundai-award.jpeg";

const AboutUsPage = () => {
    return (
        <div className="min-h-screen bg-white pt-24 pb-20">
            <div className="container mx-auto px-4">
                <div className="max-w-5xl mx-auto">
                    <h1 className="text-4xl font-bold text-[#002c5f] mb-8 border-b-4 border-[#00aad2] inline-block pb-2">
                        О компании Hyundai Service
                    </h1>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mt-10">
                        <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
                            <p>
                                Мы — официальный сервисный центр Hyundai с более чем 10-летним опытом безупречной работы. Наша миссия — обеспечивать максимальную безопасность и комфорт для каждого владельца автомобиля нашей марки.
                            </p>
                            <p>
                                Наш центр оснащен новейшим диагностическим оборудованием, рекомендованным заводом-изготовителем. Все мастера проходят регулярную сертификацию и знают каждый винтик в вашем Hyundai.
                            </p>
                            <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-[#002c5f]">
                                <h3 className="font-bold text-[#002c5f] mb-2 italic">Наши ценности:</h3>
                                <ul className="list-disc list-inside space-y-1 text-sm">
                                    <li>Прозрачность процесса ремонта</li>
                                    <li>Использование только оригинальных запчастей</li>
                                    <li>Гарантия на все виды работ</li>
                                </ul>
                            </div>
                        </div>

                        <div className="rounded-2xl overflow-hidden shadow-2xl transition-transform hover:scale-[1.02] duration-500">
                            <img 
                                src={aboutImage}
                                alt="Hyundai Workshop" 
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 text-center">
                        {[
                            { label: "Лет на рынке", value: "10+" },
                            { label: "Клиентов", value: "50,000+" },
                            { label: "Мастеров", value: "40+" },
                            { label: "Гарантия", value: "5 лет" }
                        ].map((stat, i) => (
                            <div key={i} className="p-4">
                                <div className="text-3xl font-bold text-[#002c5f]">{stat.value}</div>
                                <div className="text-gray-500 text-sm uppercase tracking-wider mt-1">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutUsPage;
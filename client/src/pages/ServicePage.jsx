import React from 'react';

const ServicePage = () => {
    return (
        <div className="pt-24 pb-20 bg-white min-h-screen">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-4xl font-bold text-[#002c5f] mb-8">
                        Сервисное обслуживание
                    </h1>
                    
                    <div className="max-w-none">
                        <p className="text-lg mb-10 leading-relaxed text-[#002c5f] font-medium">
                            Регулярное техническое обслуживание — залог долгой и безопасной эксплуатации вашего автомобиля. 
                            Наши специалисты проходят ежегодную сертификацию и используют современное диагностическое оборудование.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-10">
                            
                            <div className="bg-[#002c5f] p-8 rounded-xl shadow-lg text-white transform hover:scale-105 transition-transform">
                                <h3 className="text-xl font-bold mb-4 uppercase tracking-wider">
                                    Запись на ТО
                                </h3>
                                <p className="mb-6 text-gray-200">
                                    Укажите пробег вашего авто и выберите удобное время для визита в наш центр.
                                </p>
                                <button className="text-[#fff] font-bold hover:text-white transition-colors flex items-center gap-2">
                                    Перейти к форме <span>→</span>
                                </button>
                            </div>

                            <div className="bg-[#002c5f] p-8 rounded-xl shadow-lg text-white transform hover:scale-105 transition-transform">
                                <h3 className="text-xl font-bold mb-4 uppercase tracking-wider">
                                    Гарантия
                                </h3>
                                <p className="mb-6 text-gray-200">
                                    Узнайте больше о нашей программе защиты клиентов и расширенной гарантии на 5 лет.
                                </p>
                                <button className="text-[#fff] font-bold hover:text-white transition-colors flex items-center gap-2">
                                    Подробнее <span>→</span>
                                </button>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServicePage;
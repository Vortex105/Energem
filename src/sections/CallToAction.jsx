import React from 'react';
import Solarman from '../assets/solar-man.png';

const CallToAction = () => {
    const items = [
        { index: 1, text: 'Solar Panel Installation' },
        { index: 2, text: 'Battery Storage Solutions' },
        { index: 3, text: 'Smart Home Integration' },
        { index: 4, text: 'Wind Power Generator' },
    ];

    return (
        <section className="bg-gray-100 py-16 sm:py-20">
            <div className="container mx-auto px-6 sm:px-10 lg:px-36 flex flex-col-reverse lg:flex-row items-stretch gap-12">

                {/* Text Content */}
                <div className="flex-1 flex flex-col justify-between">
                    <div>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 sm:mb-8 text-center lg:text-left">
                            <span className="block text-black">Trusted services</span>
                            <span className="block text-gray-600">for your various needs</span>
                        </h2>

                        {/* CTA Button */}
                        <div className="text-center lg:text-left mb-8 sm:mb-10">
                            <a 
                                href="#" 
                                className="inline-flex items-center bg-green-500 text-white font-semibold px-5 py-3 sm:px-6 sm:py-3 rounded-lg hover:bg-green-600 transition-colors"
                            >
                                Get in Touch <span className="ml-2 transform -rotate-45 text-lg sm:text-xl">→</span>
                            </a>
                        </div>
                    </div>

                    {/* Items Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                        {items.map(item => (
                            <div 
                                key={item.index} 
                                className="flex flex-col p-4 sm:p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow bg-white"
                            >
                                <div className="flex flex-col items-start gap-1 mb-2">
                                    <span className="text-gray-400 font-bold text-lg sm:text-xl">0{item.index}</span>
                                    <span className="text-gray-700 text-left text-xl sm:text-2xl font-extrabold">{item.text}</span>
                                </div>
                                <a 
                                    href="#" 
                                    className="text-black underline hover:text-gray-800 transition-colors text-sm sm:text-base text-left mt-auto w-fit"
                                >
                                    View Details
                                </a>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Image */}
                <div className="flex-1 flex justify-center lg:justify-end">
                    <img 
                        src={Solarman} 
                        alt="Solar Man" 
                        className="w-full max-w-[400px] sm:max-w-[500px] md:max-w-[600px] lg:max-w-full object-contain rounded-3xl h-auto"
                    />
                </div>

            </div>
        </section>
    );
};

export default CallToAction;

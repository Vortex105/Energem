import React, { useEffect, useState, useRef } from "react";
import bg from "../assets/hero-bg.jpg";
import slide1 from "../assets/carousel-1.jpg";
import slide2 from "../assets/carousel-2.jpg";
import slide3 from "../assets/carousel-3.jpg";

export default function Hero() {
    const slides = [
        {
            image: slide1,
            title: "Smart energy monitoring",
            subtitle: "Actionable insights to reduce consumption and costs",
        },
        {
            image: slide2,
            title: "Predictive maintenance",
            subtitle: "Cut downtime using AI-driven anomaly detection",
        },
        {
            image: slide3,
            title: "Grid-scale optimization",
            subtitle: "Coordinate distributed resources for efficiency",
        },
    ];

    const [current, setCurrent] = useState(0);
    const timerRef = useRef(null);
    const intervalMs = 4500;

    useEffect(() => {
        startAutoPlay();
        return stopAutoPlay;
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [current]);

    function startAutoPlay() {
        stopAutoPlay();
        timerRef.current = setInterval(() => {
            setCurrent((c) => (c + 1) % slides.length);
        }, intervalMs);
    }

    function stopAutoPlay() {
        if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }
    }

    return (
        <section
            className="relative w-full min-h-screen flex items-center py-16 px-8 md:px-16 lg:px-24 overflow-hidden"
            style={{
                backgroundImage: `url(${bg})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            {/* dark transparent layer */}
            <div className="absolute inset-0 layer-bg pointer-events-none" />

            <div className="relative z-10 container mx-auto w-full flex flex-col lg:flex-row items-start gap-8">
                {/* Left - Intro */}
                <div className="w-full lg:w-2/3 text-white">
                    <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
                        Energize your operations with smarter energy
                        <span className="block text-transparent bg-clip-text bg-linear-to-r from-green-300 to-blue-300">
                            {" "}
                            intelligence.
                        </span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-200 max-w-2xl mb-6">
                        Real-time monitoring, predictive analytics, and automated control to
                        lower costs, reduce emissions, and keep your systems running.
                    </p>

                    <div className="flex flex-wrap items-center gap-4 mt-4">
                        <a
                            href="#products"
                            className="inline-flex items-center gap-3 text-sm md:text-base font-medium text-white underline-offset-4 hover:underline"
                        >
                            <span className="underline decoration-white/60">Explore products</span>
                            <svg
                                className="w-4 h-4 transform translate-x-0 transition-transform group-hover:translate-x-1"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                                aria-hidden
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"></path>
                            </svg>
                        </a>

                        <a
                            href="#contact"
                            className="inline-flex items-center gap-3 text-sm md:text-base font-medium text-gray-200 hover:text-white"
                        >
                            <span className="border-b border-gray-300/40 pb-0.5">Talk to sales</span>
                            <svg
                                className="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                                aria-hidden
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"></path>
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Right - Carousel */}
                <div className="w-0 lg:w-1/3 shrink-0">
                    <div className="relative bg-white/5 border border-white/10 rounded-xl overflow-hidden shadow-xl h-72 md:h-80">
                        {/* slides */}
                        {slides.map((s, idx) => (
                            <div
                                key={idx}
                                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                                    idx === current ? "opacity-100 z-10" : "opacity-0 z-0"
                                }`}
                                aria-hidden={idx !== current}
                            >
                                <img
                                    src={s.image}
                                    alt={s.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent" />
                                <div className="absolute left-4 bottom-4 right-4 text-white">
                                    <h3 className="text-lg md:text-xl font-semibold">{s.title}</h3>
                                    <p className="text-sm md:text-base text-gray-200 mt-1">
                                        {s.subtitle}
                                    </p>
                                </div>
                            </div>
                        ))}

                        {/* pagination dots */}
                        <div className="absolute left-1/2 transform -translate-x-1/2 bottom-3 flex items-center gap-2">
                            {slides.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setCurrent(idx)}
                                    className={`w-2 h-2 rounded-full transition-all duration-200 ${
                                        idx === current ? "bg-white scale-125" : "bg-white/40"
                                    }`}
                                    aria-label={`Show slide ${idx + 1}`}
                                />
                            ))}
                        </div>

                        {/* pause on hover */}
                        <div
                            className="absolute inset-0"
                            onMouseEnter={stopAutoPlay}
                            onMouseLeave={startAutoPlay}
                            aria-hidden
                        />
                    </div>
                </div>
                           {/* Stats Card - responsive */}
<div className="
 
            w-full 
            flex 
            justify-center 
            md:absolute md:right-0 md:bottom-6
            md:w-auto
            z-20
        
">
    <div className="bg-white/6 backdrop-blur-sm border border-white/10 text-white rounded-lg shadow-lg w-full max-w-sm md:w-96">
        <div className="p-4 md:p-6">
            <h4 className="text-sm text-gray-200 uppercase tracking-wider mb-3">
                Company stats
            </h4>
            <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                    <div className="text-2xl font-bold">120M+</div>
                    <div className="text-xs text-gray-300 mt-1">kWh saved</div>
                </div>
                <div>
                    <div className="text-2xl font-bold">1,200</div>
                    <div className="text-xs text-gray-300 mt-1">Sites</div>
                </div>
                <div>
                    <div className="text-2xl font-bold">55%</div>
                    <div className="text-xs text-gray-300 mt-1">Avg reduction</div>
                </div>
            </div>

            <div className="mt-4 text-xs text-gray-400">
                Trusted by energy teams and system operators around the world.
            </div>
        </div>
    </div>
</div>
            </div>



        </section>
    );
}
import React from "react";
import {
  FaSolarPanel,
  FaBatteryFull,
  FaHome,
  FaHeadset,
  FaMoneyBillWave,
  FaRegLightbulb,
} from "react-icons/fa";

const Offers = () => {
  const offers = [
    {
      title: "Premium Solar Panels",
      description: "High-efficiency solar panels with a 25-year warranty.",
      icon: FaSolarPanel,
      color: "text-yellow-500",
    },
    {
      title: "Battery Storage Solutions",
      description: "Reliable energy storage for uninterrupted power supply.",
      icon: FaBatteryFull,
      color: "text-blue-500",
    },
    {
      title: "Smart Home Integration",
      description:
        "Seamless integration with smart home systems for optimal energy use.",
      icon: FaHome,
      color: "text-green-500",
    },
    {
      title: "24/7 Customer Support",
      description:
        "Round-the-clock support to assist you with any issues or questions.",
      icon: FaHeadset,
      color: "text-red-500",
    },
    {
      title: "Flexible Financing Options",
      description: "Affordable payment plans to suit your budget.",
      icon: FaMoneyBillWave,
      color: "text-purple-500",
    },
    {
      title: "Free Energy Consultation",
      description:
        "Expert advice to help you choose the best solar solution.",
      icon: FaRegLightbulb,
      color: "text-orange-500",
    },
  ];

  return (
    <section className="bg-gray-200 px-4 sm:px-8 lg:px-16 py-16 sm:py-20">
      {/* Heading */}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl text-center mb-12 sm:mb-16 font-bold">
        <span className="text-black block">We offer quality,</span>
        <span className="text-gray-600 block">
          with the best materials and service
        </span>
      </h2>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {offers.map((offer, index) => {
          const Icon = offer.icon;
          return (
            <div
              key={index}
              className="group bg-white p-6 sm:p-7 rounded-xl shadow-sm
              flex items-start gap-4
              transition-all duration-300
              hover:shadow-lg hover:-translate-y-1"
            >
              <div
                className={`flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 ${offer.color}`}
              >
                <Icon className="text-xl" />
              </div>

              <div>
                <h3 className="text-lg sm:text-xl font-semibold mb-2 text-black">
                  {offer.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {offer.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Offers;

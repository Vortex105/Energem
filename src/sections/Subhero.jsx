import React from "react";
import { FaApple, FaGoogle, FaAmazon, FaMicrosoft } from "react-icons/fa";

const Subhero = () => {
  const companies = [
    { name: "TechNova", icon: FaApple },
    { name: "InnoWorks", icon: FaGoogle },
    { name: "EcoSolutions", icon: FaAmazon },
    { name: "FutureGrid", icon: FaMicrosoft },
  ];

  return (
    <section className="px-4 sm:px-8 lg:px-16 mt-20 sm:mt-28 lg:mt-32 mb-20 sm:mb-24 lg:mb-28">
      {/* Headline & description */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-12 sm:mb-16 gap-6 lg:gap-12">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight lg:w-1/2">
          <span className="text-black">Focusing on quality, </span>
          <span className="text-gray-600">we maintain customer trust</span>
        </h2>

        <p className="text-gray-700 text-sm sm:text-base lg:w-1/2 max-w-xl">
          Every installation undergoes strict quality checks. We deliver
          sustainable solutions for a greener, renewable future.
        </p>
      </div>

      {/* Company logos */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 place-items-center">
        {companies.map((company, index) => {
          const Icon = company.icon;
          return (
            <div
              key={index}
              className="group flex flex-col items-center justify-center
                w-24 h-24 sm:w-28 sm:h-28 lg:w-36 lg:h-36
                bg-gray-200 text-black rounded-full shadow-sm
                transition-all duration-300
                hover:bg-white hover:text-green-600 hover:scale-110"
            >
              <Icon className="text-2xl sm:text-3xl lg:text-4xl" />
              <span className="mt-1 sm:mt-2 text-xs sm:text-sm font-medium text-center">
                {company.name}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Subhero;

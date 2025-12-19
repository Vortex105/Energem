import React, { useEffect, useState } from "react";
import testimonial1 from "../assets/testi-1.jpg";
import testimonial2 from "../assets/testi-2.jpg";
import testimonial3 from "../assets/testi-3.jpg";

const INTERVAL = 15000; // 15 seconds per testimonial

const Testimonials = () => {
  const testimonials = [
    {
      company: "TechNova",
      testi:
        "The elegance of Energem's technology lies in how effortlessly it integrated with our existing infrastructure. We were running a highly complex, globally distributed data environment, and any disruption would have been catastrophic.\n\nEnergem’s AI-driven microgrid platform optimized our energy consumption in real time, allowing us to reallocate significant computational power toward innovation instead of overhead. The result was not just efficiency, but a measurable increase in R&D velocity.",
      individual: "Marcus Thorne",
      position: "CTO, TechNova",
      image: testimonial1,
    },
    {
      company: "EcoSolutions",
      testi:
        "Energy independence is not just a financial advantage—it’s a strategic necessity. With Energem’s decentralized on-site generation and storage systems, we’ve reduced our reliance on volatile external grids.\n\nBeyond cost savings, the resilience of our operations has improved dramatically. Their platform gives us confidence that our infrastructure is protected against both physical disruptions and digital threats.",
      individual: "Priya Sharma",
      position: "CEO, EcoSolutions",
      image: testimonial2,
    },
    {
      company: "InnoWorks",
      testi:
        "Powering immersive digital experiences comes with a very real-world energy cost. As we scale our virtual platforms, sustainability had to be more than a promise—it had to be provable.\n\nEnergem’s transparency tools allow us to show our users exactly how clean energy supports their experience. That trust has become foundational to how we build the future of the metaverse.",
      individual: "Amara Okoro",
      position: "CMO, InnoWorks",
      image: testimonial3,
    },
  ];

  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, INTERVAL);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="px-4 sm:px-6 md:px-12 lg:px-24 py-16">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 text-center">
        <span className="block text-black">See how we solve problems,</span>
        <span className="block text-gray-600">right on target</span>
      </h2>

      {/* Carousel */}
      <div className="bg-gray-300 rounded-xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-2 items-center gap-8 sm:gap-10 min-h-[400px]">
        {/* Left Content */}
        <div className="flex flex-col justify-center text-center lg:text-left">
          <h3 className="font-semibold text-black text-2xl sm:text-3xl mb-4 sm:mb-6">
            {testimonials[active].company}
          </h3>
          <p className="text-gray-700 font-medium mb-4 sm:mb-6 whitespace-pre-line leading-relaxed text-sm sm:text-base">
            "{testimonials[active].testi}"
          </p>
          <p className="font-semibold text-black">{testimonials[active].individual}</p>
          <p className="text-sm text-gray-500">{testimonials[active].position}</p>
        </div>

        {/* Right Image */}
        <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[400px] rounded-xl overflow-hidden">
          <img
            src={testimonials[active].image}
            alt={testimonials[active].company}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Pagination */}
      <div className="flex gap-3 mt-6 max-w-md mx-auto lg:mx-0">
  {testimonials.map((_, i) => (
    <div key={i} className="h-1 flex-1 bg-gray-300 rounded overflow-hidden">
      {i === active && (
        <div
          key={active}
          className="h-full bg-green-500"
          style={{
            animation: `progress ${INTERVAL}ms linear forwards`,
          }}
        />
      )}
    </div>
  ))}
</div>

    </section>
  );
};

export default Testimonials;

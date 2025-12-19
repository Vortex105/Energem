import React from "react";
import { FiCheck, FiArrowUpRight } from "react-icons/fi";
import {
  FaLinkedinIn,
  FaXTwitter,
  FaFacebookF,
  FaInstagram,
} from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-black text-white mt-32">
      <div className="max-w-7xl mx-auto px-6 py-20">
        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-6">
              It&apos;s time to support zero pollution,
              <br />
              <span className="text-gray-400">
                with renewable resources
              </span>
            </h2>

            <div className="flex flex-col sm:flex-row gap-4 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <FiCheck className="text-green-500" />
                <span>Experienced for more than 10 years</span>
              </div>
              <div className="flex items-center gap-2">
                <FiCheck className="text-green-500" />
                <span>Support for the latest technology</span>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="lg:pl-16">
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-md">
              By increasing the effectiveness and efficiency of electricity use,
              the use of renewable resources is very profitable for all
              industrial services.
            </p>

            <button className="inline-flex items-center gap-2 bg-white text-black px-5 py-3 rounded-full text-sm font-bold hover:bg-gray-200 transition">
              Get in touch
              <FiArrowUpRight />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex flex-col md:flex-row items-center justify-between mt-20 gap-6">
          <div className="flex items-center gap-2 font-bold text-lg">
            <span className="text-green-500 text-xl">+</span>
            Energem
          </div>

          <nav className="flex gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-white">Home</a>
            <a href="#" className="hover:text-white">About Us</a>
            <a href="#" className="hover:text-white">Features</a>
            <a href="#" className="hover:text-white">Services</a>
            <a href="#" className="hover:text-white">Contact</a>
          </nav>

          <div className="flex gap-3">
            <a className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-800 hover:bg-gray-700 transition">
              <FaLinkedinIn className="text-gray-400 hover:text-white text-sm" />
            </a>
            <a className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-800 hover:bg-gray-700 transition">
              <FaXTwitter className="text-gray-400 hover:text-white text-sm" />
            </a>
            <a className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-800 hover:bg-gray-700 transition">
              <FaFacebookF className="text-gray-400 hover:text-white text-sm" />
            </a>
            <a className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-800 hover:bg-gray-700 transition">
              <FaInstagram className="text-gray-400 hover:text-white text-sm" />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} Energem Inc. All rights reserved</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

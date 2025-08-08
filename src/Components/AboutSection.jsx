import React from "react";
import bg from "../assets/about-one-img-1.png"
const AboutSection = () => {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between gap-10 px-6 py-12 md:py-20 bg-gradient-to-r from-blue-50 via-white to-purple-50">
      
      {/* Left: Image */}
      <div className="md:w-1/2">
        <img
          src={bg}
          alt="Vacation destination"
          className="w-full h-auto rounded-2xl shadow-2xl transition-transform duration-500 hover:scale-105"
        />
      </div>

      {/* Right: Text */}
      <div className="md:w-1/2 text-center md:text-left">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-red-800 leading-tight">
          Discover the World <br /> with Travel Pro
        </h2>
        <p className="text-gray-700 text-lg mb-4 leading-relaxed">
          Travel Pro is your trusted guide for uncovering the world’s most captivating destinations.
          Whether you're chasing waterfalls, sunbathing on tropical beaches, or exploring historical cities — we’ve got everything you need.
        </p>
        <p className="text-gray-700 text-lg mb-6 leading-relaxed">
          Browse stunning locations, top-rated spots, and activities that make your journey unforgettable. Plan smarter, travel better.
        </p>
        <button className="bg-red-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-red-700 transition duration-300">
          Explore Destinations
        </button>
      </div>
    </section>
  );
};

export default AboutSection;


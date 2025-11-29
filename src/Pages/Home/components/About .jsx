// About.jsx
import React from "react";

const About = () => {
  return (
    <div className="w-full min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-20 px-6 text-center">
        <h1 className="text-5xl font-bold mb-4">About Us</h1>
        <p className="text-xl max-w-2xl mx-auto">
          We are dedicated to building amazing products that make life easier.
          Our team is passionate about innovation, design, and user experience.
        </p>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:gap-10 gap-6 items-center">
          <img
            src="https://via.placeholder.com/400x300"
            alt="Our Mission"
            className="rounded-xl shadow-lg"
          />
          <div>
            <h2 className="text-3xl font-semibold mb-4">Our Mission</h2>
            <p className="text-gray-700">
              Our mission is to provide innovative solutions that improve
              productivity and inspire creativity. We focus on delivering
              quality products that users love.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gray-100 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">Meet Our Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Team Member Card */}
          {[
            { name: "Alice Johnson", role: "CEO", img: "https://via.placeholder.com/150" },
            { name: "Bob Smith", role: "CTO", img: "https://via.placeholder.com/150" },
            { name: "Carol Williams", role: "Designer", img: "https://via.placeholder.com/150" },
          ].map((member, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 transition-transform"
            >
              <img
                src={member.img}
                alt={member.name}
                className="w-32 h-32 mx-auto rounded-full mb-4"
              />
              <h3 className="text-xl font-semibold">{member.name}</h3>
              <p className="text-gray-500">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer Call-to-Action */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Join Our Journey</h2>
        <p className="text-gray-700 mb-6">
          Want to be part of our story? Connect with us and stay updated!
        </p>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition">
          Contact Us
        </button>
      </section>
    </div>
  );
};

export default About;

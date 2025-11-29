import React from "react";
import { Link } from "react-router-dom";
// import heroImage from "./fc0aac2a-7449-4635-8858-296e8603e56c.png"; // your uploaded image

const Hero = () => {
  return (
    <section className="bg-[#070617] py-20 h-screen grid items-center justify-between">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col-reverse md:flex-row items-center gap-12">
        {/* Left Text */}
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Faster, cleaner, easier
            <br />
            Tailwind CSS development
          </h1>
          <p className="text-gray-600 mb-8 text-lg md:text-xl">
            daisyUI is the Tailwind CSS plugin you will love! <br />
            It provides useful component class names to help you write less code and build faster.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link to={'/dashboard/modal'} className="px-6 py-3 rounded-lg border border-gray-800 text-gray-800 font-medium hover:bg-gray-100 transition">
              See components
            </Link>
            <button className="px-6 py-3 rounded-lg bg-gray-900 text-white font-medium hover:bg-black transition">
              How to use? →
            </button>
          </div>

          <p className="mt-4 text-gray-400 text-sm">
            ⚡ Powering 428,000 open source projects
          </p>
        </div>

        {/* Right Image */}
        <div className="flex-1 flex justify-center md:justify-end  absolute right-10 top-30 ">
          <div className="">
            <img
            src={'https://i.pinimg.com/736x/8c/a8/b8/8ca8b8bf4d63cee0e67c894aa58c2939.jpg'}
            alt="Tailwind Hero"
            className="w-full max-w-lg rounded-lg shadow-xl   h-96 "
          />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

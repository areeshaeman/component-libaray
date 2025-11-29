// import React from "react";
// import Footer from "./components/Footer";
// import { Link } from "react-router-dom";
// import Hero from "./components/Hero";
// import About from "./components/About ";

// const Home = () => {
//   return (
//     <div className="font-sans text-gray-900">
//         <Hero/>
//         <About/>
//       {/* Hero Section */}
//     <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
//       <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-6">
//         {/* Left Side: Text */}
//         <div className="md:w-1/2 mb-10 md:mb-0">
//           <h1 className="text-4xl md:text-5xl font-bold mb-6">
//             Welcome to Our Awesome App
//           </h1>
//           <p className="text-lg md:text-xl mb-8">
//             Build modern, responsive web apps easily using React and Tailwind CSS.
//           </p>
//           <button className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg shadow-lg hover:bg-gray-100 transition duration-300">
//             Get Started
//           </button>
//         </div>

//         {/* Right Side: Image */}
//         <div className="md:w-1/2 flex justify-center">
//           <img
//             src="https://img.freepik.com/free-vector/modern-abstract-background_23-2148893067.jpg"
//             alt="Hero"
//             className="rounded-xl shadow-2xl w-full max-w-md"
//           />
//         </div>
//       </div>
//     </section>


//       {/* Features Section */}
//       <section className="py-20 px-4 bg-gray-50">
//         <h2 className="text-3xl font-bold text-center mb-12">
//           Why Tailwind CSS?
//         </h2>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
//           <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
//             <h3 className="font-bold text-xl mb-2">Utility-First</h3>
//             <p className="text-gray-700">
//               Use low-level utility classes to build complex components without
//               leaving your HTML.
//             </p>
//           </div>
//           <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
//             <h3 className="font-bold text-xl mb-2">Responsive</h3>
//             <p className="text-gray-700">
//               Easily create fully responsive designs with mobile-first utilities
//               and breakpoints.
//             </p>
//           </div>
//           <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
//             <h3 className="font-bold text-xl mb-2">Customizable</h3>
//             <p className="text-gray-700">
//               Tailor your design system with config files, themes, and plugins.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Code Section */}
//       <section className="py-20 px-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white">
//         <div className="max-w-4xl mx-auto text-center">
//           <h2 className="text-3xl font-bold mb-6">Write Beautiful Code</h2>
//           <pre className="bg-gray-800 p-6 rounded-lg overflow-auto text-left text-sm">
//             {`<div class="bg-white p-6 rounded shadow-lg">
//   <h2 class="text-xl font-bold mb-2">Card Title</h2>
//   <p class="text-gray-700">This is a Tailwind CSS card.</p>
// </div>`}
//           </pre>
//         </div>
//       </section>

//       <Footer />
//     </div>
//   );
// };

// export default Home;


import React from "react";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import Feature from "./components/Features";


export default function NeonLanding() {
  return (
    <div className="min-h-screen bg-[#070617] text-gray-200 antialiased">
        <Hero/>

      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden -z-10">
        <div
          aria-hidden
          className="w-[70rem] h-[70rem] rounded-full blur-3xl opacity-40 bg-gradient-to-br from-purple-600 via-pink-600 to-purple-900 mx-auto transform translate-y-[-10%]"
          style={{ filter: "blur(120px)", left: "50%", marginLeft: "-35rem", top: "-18%", position: "relative" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#020214]" />
      </div>


      {/* Hero */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="px-3 py-1 rounded-full bg-white/6 text-xs">Start with us</span>
            </div>

            <h1 className="text-4xl md:text-4xl font-extrabold leading-tight" style={{ color: "#e6e6ff" }}>
             Make UI development faster, cleaner, and more enjoyable for everyone
            </h1>


           
            <div className="mt-8 flex flex-wrap gap-6 items-center text-sm text-gray-400">
              {['Buttons','cards','modal','Notification'].map((x)=> (
                <div key={x} className="px-3 py-2 bg-white/3 rounded-lg text-xs">{x}</div>
              ))}
            </div>

            {/* Feature box */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white/3 p-6 rounded-2xl backdrop-blur-sm border border-white/6">
           
                <p className="mt-3 text-sm text-gray-300">Frontend development is getting faster every day—and developers need reusable, scalable UI components that can fit into any project.</p>

                <div className="mt-4 space-y-3">
                  <label className="flex items-center gap-3">
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded bg-white/10" />
                    <span className="text-sm">Modern Design System</span>
                  </label>
                  <label className="flex items-center gap-3">
                    <input type="checkbox" className="w-4 h-4 rounded bg-white/10" />
                    <span className="text-sm">Consistent UI</span>
                  </label>
                </div>
              </div>

              <div className="flex items-center justify-center">
                <div className="w-48 h-48 rounded-xl bg-gradient-to-br from-[#120024] to-[#2a0536] flex items-center justify-center shadow-inner">
                  <svg width="72" height="72" viewBox="0 0 24 24" fill="none" className="opacity-80">
                    <path d="M12 2v20M2 12h20" stroke="#8b5cf6" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </div>

          </div>

          {/* Right column — mockup + glow */}
          <div className="flex items-center justify-center">
            <div className="w-full max-w-md p-6 rounded-3xl bg-gradient-to-br from-[#0b0b14]/70 via-[#0f0820]/50 to-transparent border border-white/6 shadow-2xl">
              <div className="h-72 flex items-center justify-center">
                {/* Replace with actual screenshot — keep aspect ratio */}
                <img src="https://i.pinimg.com/736x/33/70/ba/3370ba7e5bb3487d17a500c12cd0c6aa.jpg" alt="hero" className="object-cover rounded-xl w-full h-full shadow-lg" />
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="my-12 py-6">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-white/2 to-transparent p-6 rounded-3xl border border-white/6 flex items-center justify-between">
            <div className="text-sm text-gray-300">We aim to build the most intuitive, flexible, and complete component library for developers, students, and companies.</div>
            <button className="px-4 py-2 rounded-md bg-white/6">Learn more</button>
          </div>
        </div>

        <Feature/>

        
      
        {/* Call to action */}
        <section className="mb-20 text-center">
          <div className="max-w-2xl mx-auto p-8 rounded-3xl bg-gradient-to-br from-[#0b0b14]/60 to-transparent border border-white/6">
            <h3 className="text-2xl font-bold">Take control of your components</h3>
            <p className="mt-3 text-gray-400">All the lorem ipsum generators on the Internet tend to repeat predefined chunks as necessary.</p>
            <div className="mt-6 flex justify-center">
              <button className="px-6 py-3 rounded-full bg-white/6">Get Started</button>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <Footer/>

    </div>
  );
}

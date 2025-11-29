import React, { useRef } from "react";

export default function Feature() {
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: -300,
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: 300,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#070617] text-gray-200 antialiased">
      <main className="max-w-6xl mx-auto px-6 py-12">

        <section className="mb-20 text-center">
          <h2 className="text-2xl font-bold">Build Faster With Ready-Made Components</h2>
          <p className="mt-3 text-gray-400 max-w-2xl mx-auto">
           Build once, use anywhere. Our components are fully reusable, customizable, and optimized for clean UI development.
          </p>

          {/* Carousel Container */}
          <div className="mt-10 relative">

            {/* SCROLLABLE CARDS */}
            <div
              ref={scrollRef}
              className="flex gap-6 overflow-hidden scroll-smooth py-4"
            >
              {[
                {
                  title: "Modern & Reusable Card Component",
                  desc: "A clean and minimal card designed for displaying content in a structured and beautiful layout.",
                },
                {
                  title: "Powerful Button Variants",
                  desc: "Build actions faster with customizable buttons — including primary, secondary, outline, ghost, and icon buttons. Designed for speed, clarity, and consistent UI.",
                },
                {
                  title: "Clean & Smooth Modals",
                  desc: "Create beautiful modals with smooth animations, overlay backdrops, and flexible layouts.",
                },
                {
                  title: "Modern Card Layouts",
                  desc: "Display content in a clean and structured style. Perfect for product previews, profiles, dashboards, and content sections.",
                },
                {
                  title: "Reusable Form Elements",
                  desc: "A complete collection of inputs, textareas, toggles, selects, and more. Optimized for accessibility, validation, and smooth UX.",
                },
                {
                  title: "Framer Motion Ready",
                  desc: "Bring your interface to life with built-in motion support. Add fade-ins, slides, or scale animations to any component with minimal code.",
                },
              ].map((card, idx) => (
                <div
                  key={idx}
                  className="min-w-[280px] p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl "
                >
                  <div className="w-10 h-10 rounded-full bg-white/10 mb-4 mx-auto" />
                  <h4 className="font-semibold text-lg">{card.title}</h4>
                  <p className="text-gray-300 text-sm mt-2">{card.desc}</p>
                  <button className="mt-4 text-purple-400 text-sm">Learn More →</button>
                </div>
              ))}
            </div>

            {/* ARROWS */}
            <div className="absolute top-1/2 right-0 -translate-y-1/2 flex gap-3">
              <button
                onClick={scrollLeft}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
              >
                ‹
              </button>
              <button
                onClick={scrollRight}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
              >
                ›
              </button>
            </div>

          </div>
        </section>

      </main>
    </div>
  );
}

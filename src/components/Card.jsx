import React, { useState } from "react";

const CardShowcase = () => {
  const [copiedIndex, setCopiedIndex] = useState(null);

  const cards = [
    {
      title: "Simple Card",
      code: `<div class="bg-white w-96 h-96 shadow-lg rounded-lg overflow-hidden text-black hover:shadow-2xl transition-shadow duration-300">
          <div class="h-48 overflow-hidden">
            <img
              src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
              alt="Shoes"
              class="w-full h-full object-cover rounded-t-lg transition-transform duration-300 hover:scale-105"
            />
          </div>

          <div class="p-5 flex flex-col justify-between h-[calc(100%-12rem)] ">
            <div>
              <h2 class="text-xl font-bold mb-2">Card Title</h2>
              <p class="text-gray-700 text-sm">
                A card component has a figure, a body part, and inside body
                there are title and actions parts
              </p>
            </div>

            <div class="mt-4 flex justify-end">
              <button class="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-all">
                Buy Now
              </button>
            </div>
          </div>
      </div>`,
      element: (
        <div className="grid justify-center">
          <div class="bg-white w-96 h-96 shadow-lg rounded-lg overflow-hidden  text-black hover:shadow-2xl transition-shadow duration-300">
            <div class="h-48 overflow-hidden">
              <img
                src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                alt="Shoes"
                class="w-full h-full object-cover rounded-t-lg transition-transform duration-300 hover:scale-105"
              />
            </div>

            <div class="p-5 flex  flex-col justify-between h-[calc(100%-12rem)]">
              <div>
                <h2 class="text-xl font-bold mb-2">Card Title</h2>
                <p class="text-gray-700 text-sm">
                  A card component has a figure, a body part, and inside body
                  there are title and actions parts
                </p>
              </div>

              <div class="mt-4 flex justify-end">
                <button class="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-all">
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Image Card",
      code: `<div className="w-96 bg-white shadow-sm rounded-lg p-6 text-black">
        {/* Badge */}
        <span className="inline-block bg-yellow-400 text-black text-xs px-2 py-1 rounded-full font-semibold">
          Most Popular
        </span>
      
        {/* Header */}
        <div className="flex justify-between items-center mt-2">
          <h2 className="text-3xl font-bold">Premium</h2>
          <span className="text-xl font-semibold">$29/mo</span>
        </div>
      
        {/* Features */}
        <ul className="mt-6 flex flex-col gap-3 text-sm">
          <li className="flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-green-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>High-resolution image generation</span>
          </li>
          <li className="flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-green-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>Customizable style templates</span>
          </li>
          <li className="flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-green-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>Batch processing capabilities</span>
          </li>
          <li className="flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-green-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>AI-driven image enhancements</span>
          </li>
          <li className="flex items-center gap-2 opacity-50">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="line-through">Seamless cloud integration</span>
          </li>
          <li className="flex items-center gap-2 opacity-50">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="line-through">Real-time collaboration tools</span>
          </li>
        </ul>
      
        {/* Subscribe Button */}
        <div className="mt-6">
          <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
            Subscribe
          </button>
        </div>
      </div>`,
      element: (
        <div className="grid justify-center">
          <div className="w-96 bg-white shadow-sm rounded-lg p-6 text-black">
            {/* Badge */}
            <span className="inline-block bg-yellow-400 text-black text-xs px-2 py-1 rounded-full font-semibold">
              Most Popular
            </span>

            {/* Header */}
            <div className="flex justify-between items-center mt-2">
              <h2 className="text-3xl font-bold">Premium</h2>
              <span className="text-xl font-semibold">$29/mo</span>
            </div>

            {/* Features */}
            <ul className="mt-6 flex flex-col gap-3 text-sm">
              <li className="flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-green-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span>High-resolution image generation</span>
              </li>
              <li className="flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-green-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span>Customizable style templates</span>
              </li>
              <li className="flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-green-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span>Batch processing capabilities</span>
              </li>
              <li className="flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-green-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span>AI-driven image enhancements</span>
              </li>
              <li className="flex items-center gap-2 opacity-50">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span className="line-through">Seamless cloud integration</span>
              </li>
              <li className="flex items-center gap-2 opacity-50">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span className="line-through">
                  Real-time collaboration tools
                </span>
              </li>
            </ul>

            {/* Subscribe Button */}
            <div className="mt-6">
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Card with badge",
      code: `<div class="bg-white w-96 shadow-sm rounded-lg overflow-hidden">
  <div class="h-48 overflow-hidden">
    <img
      src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
      alt="Shoes"
      class="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
    />
  </div>

  <div class="p-5 flex flex-col gap-4">
    <div class="flex items-center gap-5">
      <h2 class="text-xl font-bold text-black">Card Title</h2>
      <div class="bg-pink-500 text-gray-800 text-xs px-3 py-1 rounded-full font-semibold">
        NEW
      </div>
    </div>

    <p class="text-gray-700 text-sm">
      A card component has a figure, a body part, and inside body there are title and actions parts
    </p>

    <div class="flex justify-end gap-2">
      <div class="border border-gray-300 text-gray-700 text-xs px-2 py-1 rounded-full hover:bg-pink-500">
        Fashion
      </div>
      <div class="border border-gray-300 text-gray-700 text-xs px-2 py-1 rounded-full hover:bg-pink-500">
        Products
      </div>
    </div>
  </div>
</div>`,
      element: (
        <div className="grid justify-center">
          <div class="bg-white w-96 shadow-sm rounded-lg overflow-hidden">
            <div class="h-48 overflow-hidden">
              <img
                src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                alt="Shoes"
                class="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>

            <div class="p-5 flex flex-col gap-4">
              <div class="flex items-center gap-5">
                <h2 class="text-xl font-bold text-black">Card Title</h2>
                <div class="bg-pink-500 text-gray-800 text-xs px-3 py-1 rounded-full font-semibold">
                  NEW
                </div>
              </div>

              <p class="text-gray-700 text-sm">
                A card component has a figure, a body part, and inside body
                there are title and actions parts
              </p>

              <div class="flex justify-end gap-2">
                <div class="border border-gray-300 text-gray-700 text-xs px-2 py-1 rounded-full hover:bg-pink-500">
                  Fashion
                </div>
                <div class="border border-gray-300 text-gray-700 text-xs px-2 py-1 rounded-full hover:bg-pink-500">
                  Products
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Card with image overlay",
      code: `<div className="bg-white p-4 rounded shadow hover:shadow-xl transition">
  <h2 className="font-bold text-lg">Hover Shadow Card</h2>
  <p>Card grows shadow on hover.</p>
</div>`,
      element: (
        <div className="grid justify-center">
          <div class="relative w-96 shadow-sm rounded-lg overflow-hidden">
            <img
              src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
              alt="Shoes"
              class="w-full h-60 object-cover"
            />

            <div class="absolute inset-0 bg-black/40 flex flex-col justify-end p-5 gap-3">
              <h2 class="text-white text-xl font-bold">Card Title</h2>

              <p class="text-white text-sm">
                A card component has a figure, a body part, and inside body
                there are title and actions parts
              </p>

              <div class="flex justify-end">
                <button class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Card with image on side",
      code: `<div  className="grid justify-center">
          <div class="flex w-96 bg-white shadow-sm rounded-lg overflow-hidden">
            <img
              src="https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
              alt="Movie"
              class="w-32 h-auto object-cover"
            />

            <div class="flex-1 p-5 flex flex-col justify-between">
              <div>
                <h2 class="text-lg font-bold mb-2">New movie is released!</h2>
                <p class="text-gray-700 text-sm">
                  Click the button to watch on Jetflix app.
                </p>
              </div>

              <div class="flex justify-end mt-4">
                <button class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                  Watch
                </button>
              </div>
            </div>
          </div>
        </div>`,
      element: (
        <div  className="grid justify-center">
          <div class="flex w-96 bg-white shadow-sm rounded-lg overflow-hidden">
            <img
              src="https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
              alt="Movie"
              class="w-32 h-auto object-cover"
            />

            <div class="flex-1 p-5 flex flex-col justify-between">
              <div>
                <h2 class="text-lg font-bold mb-2">New movie is released!</h2>
                <p class="text-gray-700 text-sm">
                  Click the button to watch on Jetflix app.
                </p>
              </div>

              <div class="flex justify-end mt-4">
                <button class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                  Watch
                </button>
              </div>
            </div>
          </div>
        </div>
      ),
    },
 
  ];

  return (
    <div className=" ">
      <div className="max-w-4xl relative text-white left-16 top-20">
        <h2 className="text-3xl font-bold mb-6">Cards</h2>
        <p>
          Cards contain content and actions about a single subject.
        </p>
        {cards.map((card, idx) => (
          <div
            key={idx}
            className="bg-gray-900 p-6 rounded-lg relative text-white space-y-8 mb-8"
          >
            <h3 className="font-semibold text-lg mb-2">{card.title}</h3>
            <div className="mb-4">{card.element}</div>
            <pre className="bg-gray-800 p-4 rounded text-sm overflow-auto hide-scrollbar mt-4 whitespace-pre">
              {card.code}
            </pre>
            <button
              onClick={() => {
                navigator.clipboard.writeText(card.code);
                setCopiedIndex(idx);
                setTimeout(() => setCopiedIndex(null), 1500);
              }}
              className="absolute top-4 right-4 bg-green-500 px-2 py-1 rounded text-white text-xs hover:bg-green-600 transition"
            >
              {copiedIndex === idx ? "Copied!" : "Copy"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CardShowcase;

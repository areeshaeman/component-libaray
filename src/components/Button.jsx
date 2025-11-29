import React, { useState } from "react";

const ButtonShowcase = () => {
  const [copiedIndex, setCopiedIndex] = useState(null); // Track which button was copied

  const buttons = [
    {
      title: "Contained Button",
      code: `<button className="bg-blue-500 text-white px-4 py-2 rounded-lg shadow-md hover:bg-blue-600 transition-all">
  Contained
</button>`,
      element: (
        <button className="bg-blue-500 text-white px-4 py-2 rounded-lg shadow-md hover:bg-blue-600 transition-all">
          Contained
        </button>
      ),
    },
    {
      title: "Outline Button",
      code: `<button className="border border-blue-500 text-blue-500 px-4 py-2 rounded-lg hover:bg-blue-500 hover:text-white transition-all">
  Outline
</button>`,
      element: (
        <button className="border border-blue-500 text-blue-500 px-4 py-2 rounded-lg hover:bg-blue-500 hover:text-white transition-all">
          Outline
        </button>
      ),
    },
    {
      title: "Button with Loading Spinner",
      code: `<button className="bg-green-500 text-white px-4 py-2 rounded-lg flex items-center gap-2">
  <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
  </svg>
  Loading
</button>`,
      element: (
        <button className="bg-green-500 text-white px-4 py-2 rounded-lg flex items-center gap-2">
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v8H4z"
            ></path>
          </svg>
          Loading
        </button>
      ),
    },
    {
      title: "Disabled Button",
      code: `<button className="bg-gray-700 text-gray-400 px-4 py-2 rounded-lg cursor-not-allowed opacity-70" disabled>
  Disabled
</button>`,
      element: (
        <button
          className="bg-gray-700 text-gray-400 px-4 py-2 rounded-lg cursor-not-allowed opacity-70"
          disabled
        >
          Disabled
        </button>
      ),
    },

    // 10 New Buttons
    {
      title: "Gradient Button",
      code: `<button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg hover:from-pink-500 hover:to-purple-500 transition-all">
  Gradient
</button>`,
      element: (
        <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg hover:from-pink-500 hover:to-purple-500 transition-all">
          Gradient
        </button>
      ),
    },
    {
      title: "Ghost Button",
      code: `<button className="border border-white text-white px-4 py-2 rounded-lg hover:bg-white hover:text-black transition-all">
  Ghost
</button>`,
      element: (
        <button className="border border-white text-white px-4 py-2 rounded-lg hover:bg-white hover:text-black transition-all">
          Ghost
        </button>
      ),
    },
    {
      title: "Pill Button",
      code: `<button className="bg-blue-500 text-white px-6 py-2 rounded-full hover:bg-blue-600 transition-all">
  Pill
</button>`,
      element: (
        <button className="bg-blue-500 text-white px-6 py-2 rounded-full hover:bg-blue-600 transition-all">
          Pill
        </button>
      ),
    },
    {
      title: "Icon Button",
      code: `<button className="bg-red-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-red-600 transition">
  <FiHeart /> Like
</button>`,
      element: (
        <button className="bg-red-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-red-600 transition">
          {/* <FiHeart /> Like */}
        </button>
      ),
    },
    {
      title: "Outline Fill on Hover",
      code: `<button className="border border-green-500 text-green-500 px-4 py-2 rounded-lg hover:bg-green-500 hover:text-white transition-all">
  Hover Fill
</button>`,
      element: (
        <button className="border border-green-500 text-green-500 px-4 py-2 rounded-lg hover:bg-green-500 hover:text-white transition-all">
          Hover Fill
        </button>
      ),
    },
    {
      title: "3D Button",
      code: `<button className="bg-purple-600 text-white px-4 py-2 rounded-lg shadow-[0_5px_0_0_#7f1dff] hover:translate-y-[-2px] transition-all">
  3D
</button>`,
      element: (
        <button className="bg-purple-600 text-white px-4 py-2 rounded-lg shadow-[0_5px_0_0_#7f1dff] hover:-translate-y-1 transition-all">
          3D
        </button>
      ),
    },
    {
      title: "Glassmorphism Button",
      code: `<button className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-lg border border-white/30 hover:bg-white/30 transition-all">
  Glass
</button>`,
      element: (
        <button className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-lg border border-white/30 hover:bg-white/30 transition-all">
          Glass
        </button>
      ),
    },
    {
      title: "Danger Button",
      code: `<button className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-all">
  Danger
</button>`,
      element: (
        <button className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-all">
          Danger
        </button>
      ),
    },
    {
      title: "Success Button",
      code: `<button className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-all">
  Success
</button>`,
      element: (
        <button className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-all">
          Success
        </button>
      ),
    },
    {
      title: "Small Button",
      code: `<button className="bg-blue-500 text-white px-2 py-1 text-sm rounded hover:bg-blue-600 transition-all">
  Small
</button>`,
      element: (
        <button className="bg-blue-500 text-white px-2 py-1 text-sm rounded hover:bg-blue-600 transition-all">
          Small
        </button>
      ),
    },
    // ... your buttons array (same as before)
  ];

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index); // Set copied button index
    setTimeout(() => setCopiedIndex(null), 1500); // Reset after 1.5s
  };

  return (
    <div className="p-6 space-y-8 min-h-screen max-w-4xl mx-auto text-white  relative top-20 left-10">
      <h2 className="text-3xl font-bold mb-4">Button </h2>
      <p>
        Buttons allow users to take actions, and make choices, with a single
        tap.
      </p>
      <p>
        Buttons communicate actions that users can take. They are typically
        placed throughout your UI, in places like:
      </p>
      <ul  className="list">
        <li>Modal windows</li>
        <li>Forms</li>
        <li>Cards</li>
        <li>Toolbars</li>
      </ul>
      {buttons.map((btn, idx) => (
        <div key={idx} className="bg-gray-900 p-6 rounded-lg relative">
          <h3 className="font-semibold text-lg mb-2">{btn.title}</h3>
          <div className="mb-4">{btn.element}</div>
          <pre className="bg-gray-800 p-4 rounded text-sm overflow-auto hide-scrollbar">
            {btn.code}
          </pre>
          <button
            onClick={() => copyToClipboard(btn.code, idx)}
            className="absolute top-4 right-4 bg-green-500 px-2 py-1 rounded text-white text-xs hover:bg-green-600 transition"
          >
            {copiedIndex === idx ? "Copied!" : "Copy"}
          </button>
        </div>
      ))}
    </div>
  );
};

export default ButtonShowcase;

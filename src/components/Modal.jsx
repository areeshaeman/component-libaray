/* The above code is a React component called `ModalShowcase` that showcases 10 different styles of
modal designs. */
import React, { useState } from "react";

const ModalShowcase = () => {
  const [openModal, setOpenModal] = useState(null); 
  const [copiedIndex, setCopiedIndex] = useState(null); 

  const modals = [
    {
      title: "Basic Centered",
      code: `<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
  <div className="bg-white rounded-lg p-6 w-96">
    <h2 className="text-xl font-bold mb-4">Basic Modal</h2>
    <p>This is a simple modal with centered content.</p>
  </div>
</div>`,
      element: (onClose) => (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96  text-black">
            <h2 className="text-xl font-bold mb-4  ">Basic Modal</h2>
            <p>This is a simple modal with centered content.</p>
            <button
              onClick={onClose}
              className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
            >
              Close
            </button>
          </div>
        </div>
      ),
    },
    {
      title: "Slide Right",
      code: `<div className="fixed top-0 right-0 h-full w-80 bg-white shadow-lg transform transition-transform duration-300 translate-x-0 z-50">
  <h2>Slide Modal</h2>
</div>`,
      element: (onClose) => (
        <div className="fixed inset-0 z-50 flex">
          <div className="fixed inset-0 " onClick={onClose}></div>
          <div className="ml-auto h-full w-80 bg-white shadow-lg p-6 transform transition-transform  text-black">
            <h2 className="text-xl font-bold mb-4">Slide Right Modal</h2>
            <p>This modal slides from the right.</p>
            <button
              onClick={onClose}
              className="mt-4 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
            >
              Close
            </button>
          </div>
        </div>
      ),
    },
    {
      title: "Slide Left",
      code: `<div className="fixed top-0 left-0 h-full w-80 bg-white shadow-lg transform transition-transform duration-300 translate-x-0 z-50">
  <h2>Slide Left Modal</h2>
</div>`,
      element: (onClose) => (
        <div className="fixed inset-0 z-50 flex">
          <div className="fixed inset-0" onClick={onClose}></div>
          <div className="mr-auto h-full w-80 bg-white shadow-lg p-6 text-black transform transition-transform">
            <h2 className="text-xl font-bold mb-4">Slide Left Modal</h2>
            <p>This modal slides from the left.</p>
            <button
              onClick={onClose}
              className="mt-4 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
            >
              Close
            </button>
          </div>
        </div>
      ),
    },
    {
      title: "Top Slide",
      code: `<div className="fixed top-0 left-1/2 transform -translate-x-1/2 bg-white rounded-b-lg shadow-lg p-6 w-96 z-50">
  <h2>Top Modal</h2>
</div>`,
      element: (onClose) => (
        <div className="fixed inset-0 z-50 flex flex-col items-center">
          <div className="fixed inset-0 " onClick={onClose}></div>
          <div className="bg-white rounded-b-lg shadow-lg p-6 w-96 mt-10 text-black">
            <h2 className="text-xl font-bold mb-4">Top Slide Modal</h2>
            <p>This modal slides from the top.</p>
            <button
              onClick={onClose}
              className="mt-4 bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600 transition"
            >
              Close
            </button>
          </div>
        </div>
      ),
    },
    {
      title: "Bottom Slide",
      code: `<div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 bg-white rounded-t-lg shadow-lg p-6 w-96 z-50">
  <h2>Bottom Modal</h2>
</div>`,
      element: (onClose) => (
        <div className="fixed inset-0 z-50 flex flex-col justify-end items-center">
          <div className="fixed inset-0 " onClick={onClose}></div>
          <div className="bg-white rounded-t-lg shadow-lg p-6 w-96 mb-6 text-black">
            <h2 className="text-xl font-bold mb-4">Bottom Slide Modal</h2>
            <p>This modal slides from the bottom.</p>
            <button
              onClick={onClose}
              className="mt-4 bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-600 transition"
            >
              Close
            </button>
          </div>
        </div>
      ),
    },
    {
      title: "Full Screen Modal",
      code: `<div className="fixed inset-0 bg-white p-6 z-50 overflow-auto">
  <h2>Full Screen</h2>
</div>`,
      element: (onClose) => (
        <div className="fixed inset-0 bg-white p-6 z-50 overflow-auto flex flex-col text-black">
          <h2 className="text-2xl font-bold mb-4">Full Screen Modal</h2>
          <p>Cover the full screen with content.</p>
          <button
            onClick={onClose}
            className="mt-4 bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition"
          >
            Close
          </button>
        </div>
      ),
    },
    {
      title: "Glassmorphism Modal",
      code: `<div className="fixed inset-0 bg-white/20 backdrop-blur-md flex items-center justify-center z-50">
  <div className="bg-white/10 p-6 rounded-lg">
    <h2>Glass Modal</h2>
  </div>
</div>`,
      element: (onClose) => (
        <div className="fixed inset-0 bg-white/20 backdrop-blur-md flex items-center justify-center z-50">
          <div className="bg-white/10 p-6 rounded-lg w-96 text-black">
            <h2 className="text-xl font-bold mb-4">Glass Modal</h2>
            <p>Backdrop blur effect modal.</p>
            <button
              onClick={onClose}
              className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
            >
              Close
            </button>
          </div>
        </div>
      ),
    },
    {
      title: "Animated Fade Modal",
      code: `<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 animate-fadeIn">
  <div className="bg-white rounded-lg p-6 w-96">
    <h2>Fade Modal</h2>
  </div>
</div>`,
      element: (onClose) => (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 animate-fadeIn">
          <div className="bg-white rounded-lg p-6 w-96 text-black">
            <h2 className="text-xl font-bold mb-4">Fade Modal</h2>
            <p>This modal fades in.</p>
            <button
              onClick={onClose}
              className="mt-4 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
            >
              Close
            </button>
          </div>
        </div>
      ),
    },
    {
      title: "Modal with Icon",
      code: `<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
  <div className="bg-white rounded-lg p-6 w-96 flex items-center gap-4">
    <svg className="h-6 w-6 text-green-500">...</svg>
    <p>Modal with icon</p>
  </div>
</div>`,
      element: (onClose) => (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96 flex flex-col items-center gap-4">
            <div className="text-green-500 text-4xl">✔️</div>
            <h2 className="text-xl font-bold mb-2 text-black">Success!</h2>
            <p className="text-center">This modal shows an icon.</p>
            <button
              onClick={onClose}
              className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
            >
              Close
            </button>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="p-6 space-y-6 min-h-screen max-w-4xl mx-auto text-white  relative left-10 top-14">
      <h2 className="text-3xl font-bold mb-6">Modal Showcase - 10 Styles</h2>
      {modals.map((modal, idx) => (
        <div key={idx} className="bg-gray-900 p-6 rounded-lg relative">
          <h3 className="font-semibold text-lg mb-2">{modal.title}</h3>
          <button
            onClick={() => setOpenModal(idx)}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
          >
            Open Modal
          </button>
          <pre className="bg-gray-800 p-4 rounded text-sm overflow-auto hide-scrollbar mt-4">{modal.code}</pre>
          <button
            onClick={() => {
              navigator.clipboard.writeText(modal.code);
              setCopiedIndex(idx);
              setTimeout(() => setCopiedIndex(null), 1500);
            }}
            className="absolute top-4 right-4 bg-green-500 px-2 py-1 rounded text-white text-xs hover:bg-green-600 transition"
          >
            {copiedIndex === idx ? "Copied!" : "Copy"}
          </button>
        </div>
      ))}

      {/* Render the active modal */}
      {openModal !== null && modals[openModal].element(() => setOpenModal(null))}
    </div>
  );
};

export default ModalShowcase;

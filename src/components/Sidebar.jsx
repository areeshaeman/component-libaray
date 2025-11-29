import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const Sidebar = () => {
  const location = useLocation();

  const links = [
    { name: "Modal", path: "modal" },
    { name: "Button", path: "button" },
    { name: "Card", path: "card" },
  ];

  return (
    <div
      className="
      w-64 
      h-screen 
      bg-[#040221e1]
      text-white 
      flex 
      flex-col 
      p-6 
      fixed 
      top-18
      left-2
      [box-shadow:0_8px_25px_rgba(0,0,0,70)] 
      rounded-3xl
      "
    >
      <h2 className="text-lg font-bold mb-6">Components</h2>

      <ul className="flex flex-col gap-3">
        {links.map((link, i) => (
          <li key={i}>
            <Link
              to={link.path}
              className={`block px-4 py-2 rounded-lg transition-all duration-200 ${
                location.pathname === link.path
                  ? "bg-green-600 text-white shadow-md"
                  : "text-gray-300 hover:bg-gray-800 hover:text-white"
              }`}
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-auto">
        <button className="w-full flex items-center justify-center gap-2 py-2 rounded-lg text-sm text-gray-300 hover:text-red-400 hover:bg-gray-800 transition-all">
          Logout
        </button>
      </div>
    </div>
  )
}

export default Sidebar

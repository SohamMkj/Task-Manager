import React from "react";
import { useState } from "react";
import { FaSun } from "react-icons/fa";
import { FaRegMoon } from "react-icons/fa";

const Navbar = () => {
  const [isDark, setIsDark] = useState(false);

  return (
    <nav className="flex justify-between bg-background text-muted py-2">
      <div className="logo">
        <span className="font-bold text-xl mx-9">Todo List!</span>
      </div>
      <ul className="flex gap-8 mx-9">
        <li className="cursor-pointer hover:font-bold transition-all duration-100">
          Home
        </li>
        <li className="cursor-pointer hover:font-bold transition-all duration-100">
          Tasks
        </li>
        <li>
          <button
            onClick={() => {
              setIsDark(!isDark);
              document.documentElement.classList.toggle("dark");
            }}
            className="border border-black rounded-lg p-2 cursor-pointer"
          >
            {isDark ? <FaSun /> : <FaRegMoon />}
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;

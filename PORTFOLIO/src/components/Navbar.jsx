import { useState, useEffect } from "react";
import hamburger from "../assets/icons/hamburger.svg";
import close from "../assets/icons/close.svg";

function Navbar({ isEditingOpen, onToggleEditing }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handlescroll = () => setIsOpen(false);
    window.addEventListener("scroll", handlescroll, { passive: true });

    return () => window.removeEventListener("scroll", handlescroll);
  }, [isOpen]);

  return (
    <>
      <header className="relative bg-gray-900 md:bg-gray-800 border-b border-slate-800 text-slate-300 min-h-30 flex justify-between items-center mx-auto max-w-7xl px-3">
        <a
          href=""
          className="flex items-center gap-2 text-3xl font-semibold group transition duration-300"
        >
          <span className="text-blue-500 font-bold group-hover:text-blue-400 group-hover:drop-shadow-[0_0_10px_rgba(59,130,246,0.85)] transition duration-300">
            &lt;/&gt;
          </span>
          <span className="group-hover:text-white group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.35)] transition duration-300">
            Devfolio
          </span>
        </a>

        <nav>
          <button
            className="md:hidden text-white p-2 w-14 h-14 opacity-80 cursor-pointer"
            onClick={() => {
              setIsOpen(!isOpen);
            }}
          >
            <img
              src={isOpen ? close : hamburger}
              alt={isOpen ? "Close" : "Menu"}
            />
          </button>

          {/* mobile menu dropdown list */}

          {isOpen && (
            <ul className="absolute top-full left-0 w-full z-50 md:hidden px-6 py-4 flex flex-col gap-4 border-t border-gray-700 bg-gray-800">
              <li>
                <a
                  href="#home"
                  onClick={() => setIsOpen(false)}
                  className="block text-gray-300 hover:text-white transition"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#project"
                  onClick={() => setIsOpen(false)}
                  className="block text-gray-300 hover:text-white transition"
                >
                  Project
                </a>
              </li>
              <li>
                <a
                  href="#skills"
                  onClick={() => setIsOpen(false)}
                  className="block text-gray-300 hover:text-white transition"
                >
                  Skills
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onToggleEditing();
                    setIsOpen(false);
                  }}
                  className={`inline-flex items-center gap-1.5 transition cursor-pointer ${
                    isEditingOpen
                      ? "text-blue-400 font-medium"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  <span>Editing</span>
                  <svg
                    className={`w-3.5 h-3.5 transition-transform duration-300 ${
                      isEditingOpen ? "rotate-180" : "rotate-0"
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={() => setIsOpen(false)}
                  className="block text-gray-300 hover:text-white transition"
                >
                  About
                </a>
              </li>
            </ul>
          )}

          {/* desktop UI */}
          <ul className="hidden md:flex items-center gap-8 text-xl text-gray-300 font-medium">
            <li className="text-gray-300 hover:text-white transition cursor-pointer">
              Home
            </li>
            <li className="text-gray-300 hover:text-white transition cursor-pointer">
              Projects
            </li>
            <li className="text-gray-300 hover:text-white transition cursor-pointer">
              Skills
            </li>
            <li className="text-gray-300 hover:text-white transition cursor-pointer ">
              <button
                type="button"
                onClick={onToggleEditing}
                className={`inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                  isEditingOpen
                    ? "text-indigo-400 font-semibold"
                    : "hover:text-indigo-300"
                }`}
              >
                <span>Editing</span>
                <svg
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${
                    isEditingOpen ? "rotate-180" : "rotate-0"
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
            </li>
            <li className="text-gray-300 hover:text-white transition cursor-pointer">
              About
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}

export default Navbar;

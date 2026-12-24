function Navbar() {
  return (
    <>
      <header className="bg-gray-800 border-b border-slate-800 text-slate-300 min-h-30 flex justify-between items-center mx-auto max-w-7xl px-3">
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
          <ul className="flex items-center gap-8 text-xl text-gray-300 font-medium">
            <li className="text-gray-300 hover:text-white transition cursor-pointer">
              Home
            </li>
            <li className="text-gray-300 hover:text-white transition cursor-pointer">
              Projects
            </li>
            <li className="text-gray-300 hover:text-white transition cursor-pointer">
              Skills
            </li>
            <li className="text-gray-300 hover:text-white transition cursor-pointer">
              Editing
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

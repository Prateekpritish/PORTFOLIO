import pritishImg from "../assets/Pritish.png";
import x from "../assets/icons/x.png";
import insta from "../assets/icons/insta.png";
import linkedin from "../assets/icons/linkedin.png";
import github from "../assets/icons/github.png";
import arrow from "../assets/icons/arrow.png";

function Hero() {
  return (
    <>
      <section className="relative max-w-7xl mx-auto min-h-156 px-3 py-4 md:py-10  bg-gray-800  overflow-hidden ">
        {/* Image portrait for  mobile screen UI */}
        <div className="md:hidden w-full max-w-full aspect-square   rounded-2xl overflow-hidden  shadow-lg">
          <img
            src={pritishImg}
            alt="Portrait"
            className=" w-full h-full object-cover object-top mask-b-from-86% mask-b-to-100%"
          />
        </div>
        <hr className="md:hidden w-full border-t border-gray-600 drop-shadow-2xl  " />

        {/* Image portrait for Desktop UI */}
        <img
          src={pritishImg}
          alt="Portrait"
          className="hidden md:block absolute bottom-0 left-1/2 -translate-x-1/2  max-h-full max-w-none w-auto object-contain z-0 pointer-events-none"
        />

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 items-center gap-8  ">
          <div className="md:col-span-5  my-18">
            <div className="w-30 h-1.5 mb-6 rounded-full bg-white"></div>
            <h1 className="drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] text-4xl md:text-5xl font-extrabold tracking-tight leading-tight text-white">
              I am Pritish, a Web Developer
            </h1>
            <p className="drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)] text-gray-400 text-base leading-relaxed mt-4">
              I build full-stack web applications on the PERN stack and
              integrate practical AI agents that turn static interfaces into
              intelligent, database-driven tools.
            </p>
            <a
              href="#projects"
              className="mx-1 mt-8 w-22 h-22 rounded-full bg-blue-600 hover:bg-blue-500 flex items-center justify-center cursor-pointer transition-all duration-200 hover:scale-110 active:scale-95 hover:shadow-lg hover:shadow-blue-500/40"
            >
              <img src={arrow} alt="MORE!" className="w-11 h-11 rotate-90" />
            </a>
          </div>

          <aside className=" md:col-span-4 md:col-start-9  ">
            <h2 className="drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)] text-18 font-bold tracking-widest uppercase text-white  mb-3">
              ABOUT ME
            </h2>
            <p className="drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)] text-gray-400 text-sm leading-relaxed px-2 mb-4">
              MCA graduate and software developer grounded in C++ Data
              Structures & Algorithms, focused on writing clean, scalable code
              from database schema to React UI.
            </p>
            <a
              href="#about"
              className="drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)] inline-flex items-center gap-2 text-18 font-bold tracking-widest uppercase text-white border-b border-gray-500 pb-2 hover:border-white transition cursor-pointer"
            >
              LEARN MORE →
            </a>
            <hr className="border-gray-700 my-8" />
            <h2 className="drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)] text-lg font-bold tracking-widest uppercase text-white mb-3">
              MY WORK
            </h2>
            <p className="drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)] text-gray-400 text-sm leading-relaxed px-2  mb-4">
              Built from scratch on React, Express, and PostgreSQL—inspect the
              system architecture below or test my live AI agent in the
              bottom-right corner.
            </p>
            <a
              href="#about"
              className="drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)] inline-flex items-center gap-2 text-18 font-bold tracking-widest uppercase text-white border-b border-gray-500 pb-2 hover:border-white transition cursor-pointer"
            >
              VIEW ARCHITECTURE →
            </a>
            <hr className="border-gray-700 my-7" />

            <div className="md:p-0 pb-8">
              <h2 className="drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)] text-18 font-bold tracking-widest uppercase text-white mb-6">
                FOLLOW ME
              </h2>
              <ul className="drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)] flex items-center gap-4">
                <li>
                  <a
                    href="https://github.com/Prateekpritish"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="block hover:opacity-80 hover:-translate-y-0.5 transition duration-200 cursor-pointer"
                  >
                    <img src={github} alt="GitHub" className="w-7 h-7" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://linkedin.com/in/pritish-sarkar-1a9149198"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Linkedin"
                    className="block hover:opacity-80 hover:-translate-y-0.5 transition duration-200 cursor-pointer"
                  >
                    <img src={linkedin} alt="Linkedin" className="w-7 h-7" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="block hover:opacity-80 hover:-translate-y-0.5 transition duration-200 cursor-pointer"
                  >
                    <img src={insta} alt="Instagram" className="w-7 h-7" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://x.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="x"
                    className="block hover:opacity-80 hover:-translate-y-0.5 transition duration-200 cursor-pointer"
                  >
                    <img src={x} alt="x" className="w-7 h-7" />
                  </a>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

export default Hero;

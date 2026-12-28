import { useEffect, useRef } from "react";

function Editing({ isEditingOpen, onClose }) {
  const videoRefs = useRef([]);

  useEffect(() => {
    videoRefs.current.forEach((video) => {
      if (!video) return;
      if (isEditingOpen) {
        video.currentTime = 0;
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [isEditingOpen]);

  const teasers = ["/videos/teaser_1.mp4", "/videos/teaser_2.mp4"];

  return (
    <>
      <section className="min-h-[calc(100vh-4rem)] md:min-h-155 w-full md:max-w-7xl mx-auto   bg-transparent  backdrop-blur-xl border-b border-white/15 ">
        {/* Desktop UI */}

        <div className=" hidden md:grid grid-cols-2 items-center gap-12 h-full px-7 py-4">
          <div className="flex flex-col justify-center space-y-5">
            <span className="text-xl uppercase tracking-widest opacity-90 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,1.5)]">
              Creative Side Skill
            </span>
            <h2 className="text-5xl font-semibold tracking-tight text-amber-50 drop-shadow-[0_2px_8px_rgba(0,0,0,1.5)] ">
              Video Editing & Motion
            </h2>
            <p className="text-base leading-relaxed opacity-90 max-w-md text-gray-50 drop-shadow-[0_2px_8px_rgba(0,0,0,1.5)]">
              Alongside software engineering, I love editing videos as a
              creative side skill—crafting clean cuts, pacing, and motion
              graphics using Premiere Pro and After Effects.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="px-3 py-1 text-xs rounded-full border border-current/20 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,1.5)]">
                Adobe Premiere Pro
              </span>
              <span className="px-3 py-1 text-xs rounded-full border border-current/20 text-white  drop-shadow-[0_2px_8px_rgba(0,0,0,1.5)]">
                Adobe After Effects
              </span>
            </div>
          </div>
          <aside
            aria-label="Video editing showcase"
            className="flex flex-col justify-center gap-7 w-full max-w-md ml-auto"
          >
            {teasers.map((src, index) => (
              <div
                key={src}
                className="aspect-video w-full rounded-xl overflow-hidden border border-current/15 bg-black/30 shadow-xl shadow-black/40"
              >
                <video
                  ref={(el) => (videoRefs.current[index] = el)}
                  src={src}
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover pointer-events-none"
                />
              </div>
            ))}
          </aside>
        </div>
        {/* mobile UI */}

        <div className="flex md:hidden flex-col justify-center gap-6 px-5 py-6">
          {/* Top: Description */}
          <div className="flex flex-col space-y-3">
            <span className="text-xs uppercase tracking-widest opacity-90 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,1)]">
              Creative Side Skill
            </span>
            <h2 className="text-3xl font-semibold tracking-tight text-amber-50 drop-shadow-[0_2px_8px_rgba(0,0,0,1)]">
              Video Editing & Motion
            </h2>
            <p className="text-sm leading-relaxed opacity-90 text-gray-50 drop-shadow-[0_2px_8px_rgba(0,0,0,1)]">
              Alongside software engineering, I love editing videos as a
              creative side skill—crafting clean cuts, pacing, and motion
              graphics using Premiere Pro and After Effects.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="px-3 py-1 text-xs rounded-full border border-white/20 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,1)]">
                Adobe Premiere Pro
              </span>
              <span className="px-3 py-1 text-xs rounded-full border border-white/20 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,1)]">
                Adobe After Effects
              </span>
            </div>
          </div>

          {/* Bottom: Two Stacked Mini Video Windows */}
          <aside
            aria-label="Mobile video editing showcase"
            className="flex flex-col gap-4 w-full max-w-md mx-auto"
          >
            {teasers.map((src, index) => (
              <div
                key={`mobile-${src}`}
                className="aspect-video w-full rounded-xl overflow-hidden border border-white/15 bg-black/30 shadow-xl shadow-black/40"
              >
                <video
                  ref={(el) => (videoRefs.current[index + teasers.length] = el)}
                  src={src}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  className="w-full h-full object-cover pointer-events-none"
                />
              </div>
            ))}
          </aside>
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close editing showcase"
              className="p-2.5 rounded-full border border-white/20 bg-white/5 text-white/80 hover:text-white hover:bg-white/10 active:scale-95 transition cursor-pointer shadow-md shadow-black/40"
            >
              {/* Replace this SVG with your downloaded SVG if you prefer */}
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 15l7-7 7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

export default Editing;

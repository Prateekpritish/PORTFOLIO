import { useEffect, useRef } from "react";

function Editing({ isEditingOpen }) {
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
      <section className="min-h-155 mx-auto w-7xl  bg-transparent  backdrop-blur-xl border-b border-white/15 ">
        <div className="grid grid-cols-2 items-center gap-12 h-full px-7 py-4">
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
      </section>
    </>
  );
}

export default Editing;

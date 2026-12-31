"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { workVideos, type WorkVideo } from "@/lib/data";
import { site } from "@/lib/site";
import { SectionHead } from "./SectionHead";

function Clip({ v }: { v: WorkVideo }) {
  const ref = useRef<HTMLVideoElement>(null);
  // Once a visitor pauses a clip, scrolling must not start it again.
  const held = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current!;
    held.current = window.matchMedia("(prefers-reduced-data: reduce)").matches;
    let inView = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const start = () => {
      clearTimeout(timer);
      if (inView && !held.current) el.play().catch(() => {});
    };

    // Buffer well before the clip is reached, so it is ready on arrival.
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || held.current) return;
        el.preload = "auto";
        near.disconnect();
      },
      { rootMargin: "1800px 600px" },
    );
    const seen = new IntersectionObserver(
      ([e]) => {
        inView = e.isIntersecting;
        clearTimeout(timer);
        if (!inView) el.pause();
        // Starting with too little buffered makes the clip stutter, so the
        // poster stays up until enough has loaded. Some phones never preload,
        // so after a moment ask them to play anyway.
        else if (el.readyState >= HTMLMediaElement.HAVE_ENOUGH_DATA) start();
        else timer = setTimeout(start, 2500);
      },
      { threshold: 0.25 },
    );
    el.addEventListener("canplaythrough", start);
    near.observe(el);
    seen.observe(el);
    return () => {
      clearTimeout(timer);
      el.removeEventListener("canplaythrough", start);
      near.disconnect();
      seen.disconnect();
    };
  }, []);

  const toggle = () => {
    const el = ref.current!;
    held.current = !el.paused;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  return (
    <figure className="w-[72vw] max-w-[19rem] shrink-0 snap-start sm:w-auto sm:max-w-none">
      <div className="relative aspect-[9/16] overflow-hidden rounded-[1.75rem] bg-navy">
        <video
          ref={ref}
          src={`/videos/${v.file}.mp4`}
          poster={`/videos/${v.file}.jpg`}
          muted
          loop
          playsInline
          preload="none"
          aria-label={v.title}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <button
          type="button"
          onClick={toggle}
          aria-label={`${playing ? "Pause" : "Play"} video: ${v.title}`}
          className="absolute bottom-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-white text-navy shadow"
        >
          {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
        </button>
      </div>
      <figcaption className="mt-4 font-display text-xl font-semibold text-fg">{v.title}</figcaption>
    </figure>
  );
}

/** Silent clips of the team's own jobs. Renders nothing until clips are listed in data.ts. */
export function WorkVideos() {
  if (!workVideos.length) return null;
  return (
    <section className="mx-auto max-w-7xl px-5 pt-24 sm:px-8 sm:pt-32">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHead title="Watch the team at work" body="Short clips from our own installations, filmed on site." />
        <a href={site.socials.tiktok} target="_blank" rel="noreferrer" className="rounded-full border border-line bg-white px-5 py-3 font-semibold text-fg shadow-sm transition hover:-translate-y-0.5">
          More on TikTok
        </a>
      </div>
      <div className="-mx-5 mt-12 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
        {workVideos.map((v) => <Clip key={v.file} v={v} />)}
      </div>
    </section>
  );
}

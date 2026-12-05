"use client";
import dynamic from "next/dynamic";

// The WebGL scene only runs in the browser.
export const HouseScene = dynamic(() => import("./HouseScene"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full w-full place-items-center">
      <div className="h-16 w-16 animate-spin rounded-full border-2 border-white/10 border-t-sun" />
    </div>
  ),
});

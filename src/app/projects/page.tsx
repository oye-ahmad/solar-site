import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/Sections";
import { ProjectGrid } from "@/components/ProjectGrid";
import { WorkVideos } from "@/components/WorkVideos";
import { photos } from "@/lib/data";

export const metadata: Metadata = { title: "Projects", description: "Solar, CCTV and networking projects across Jhang Bahtar, Attock, Fateh Jang, Wah Cantt and Rawalpindi." };

export default function ProjectsPage() {
  return (
    <>
      <PageHero photo={photos.solarFarmSky} title="Work we're proud to put our name on." body="Homes, factories, schools and shops. Filter by service to see what we've built." />
      <WorkVideos />
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <ProjectGrid />
      </section>
      <CtaBand />
    </>
  );
}

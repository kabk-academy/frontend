import HeroSection from "@/components/public/home/hero-section";
import { LatestCoursesSection, LatestCoursesSectionSkeleton } from "@/components/public/home/latest-courses-section";
import { OurMission } from "@/components/public/home/our-mission";
import { OurPartners } from "@/components/public/home/our-partners";
import { Suspense } from "react";

export default function Home() {
  return (
    <main className="container">
      <HeroSection />
      <hr />
      <Suspense fallback={<LatestCoursesSectionSkeleton />}>
        <LatestCoursesSection />
      </Suspense>
      <hr />
      <OurMission />
      <hr />
      <OurPartners />
    </main>
  );
}

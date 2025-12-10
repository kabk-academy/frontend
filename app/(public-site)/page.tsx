import HeroSection from "@/components/public/home/hero-section";
import { LatestCoursesSection, LatestCoursesSectionSkeleton } from "@/components/public/home/latest-courses-section";
import { OurMission } from "@/components/public/home/our-mission";
import { OurPartners } from "@/components/public/home/our-partners";
import { Suspense } from "react";

export default function Home() {
  return (
    <main className="max-w-7xl mx-auto space-y-8 px-4 md:px-6 lg:px-8">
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

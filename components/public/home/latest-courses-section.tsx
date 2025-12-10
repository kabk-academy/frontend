import { fetchLatestCourses } from "@/app/api/courses/latest-courses/route";
import { CourseCardProps } from "@/app/lib/definitions";
import { CourseCard, CourseCardSkeleton } from "@/components/courses/items/course-card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";

export async function LatestCoursesSection() {
    const LatestCourses = await fetchLatestCourses();

    return (
        <section className="flex flex-col gap-y-8" id="latest-courses">
            <h2 className="text-3xl font-semibold">آخرین دوره‌ها</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {LatestCourses.map((course: CourseCardProps) => (
                    <CourseCard
                        key={course.id}
                        id={course.id}
                        title={course.title}
                        slug={course.slug}
                        description={course.description}
                        teachers={course.teachers}
                        categories={course.categories}
                        imageUrl={course.imageUrl}
                        total_hours={course.total_hours}
                    />
                ))}
            </div>
            <Button variant="default" size="lg" className="self-center mt-4" asChild>
                <Link href="/courses">
                    مشاهده همه دوره‌ها
                </Link>
            </Button>
        </section>
    );
}

export function LatestCoursesSectionSkeleton() {
    return (
        <section className="flex flex-col gap-y-8" id="latest-courses">
            <h2 className="text-3xl font-semibold">آخرین دوره‌ها</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, index) => (
                    <CourseCardSkeleton key={index} />
                ))}
            </div>
            <Skeleton className="h-10 rounded-md px-6 w-48 self-center mt-4" />
        </section>
    );
}
"use client";

import { CourseCardProps, RoadmapProps } from "@/app/lib/definitions";
import { CourseCard } from "@/components/courses/items/course-card";
import { RoadmapCard } from "@/components/courses/items/roadmap-card";

export function CourseGrid({ items }: { items: Array<CourseCardProps | RoadmapProps> }) {
    return (
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:col-span-3 lg:gap-x-8">
            {items.map((item) => {
                switch (item.contentType) {
                    case "course":
                        return (
                            <CourseCard
                                key={`course-${item.id}`}
                                id={item.id}
                                title={item.title}
                                slug={item.slug}
                                description={item.description}
                                teachers={item.teachers}
                                categories={item.categories}
                                imageUrl={item.imageUrl}
                                totalHours={item.totalHours}
                            />
                        );
                    case "roadmap":
                        return (
                            <RoadmapCard
                                key={`roadmap-${item.id}`}
                                id={item.id}
                                title={item.title}
                                slug={item.slug}
                                imageUrl={item.imageUrl}
                                totalHours={item.totalHours}
                                totalVideos={item.totalVideos}
                                totalCourses={item.totalCourses}
                            />
                        );
                }
            })}
        </div>
    );
}
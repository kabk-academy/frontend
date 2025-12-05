import { DashboardCourseCardSkeleton } from "@/components/courses/items/skeletons/dashboard-course-card-skeleton";

export default function DashboardCourseCardGridSkeleton() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, index) => (
                <DashboardCourseCardSkeleton key={index} />
            ))}
        </div>
    )
}
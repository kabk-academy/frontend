import DashboardCourseCardGridSkeleton from "@/components/courses/lists/grids/skeletons/dashboard-course-card-grid-skeleton";

export default function Loading() {
    return (
        <div className="px-4 lg:px-6 space-y-8">
            <h1 className="text-3xl font-bold mb-4">دوره‌های پیشنهادی</h1>
            <DashboardCourseCardGridSkeleton />
        </div>
    )
}
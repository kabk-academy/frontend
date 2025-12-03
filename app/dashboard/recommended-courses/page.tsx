import { recommendedCourses } from "@/app/lib/placeholder-data";
import DashboardCourseCardGrid from "@/components/courses/dashboard-course-card-grid";



export default function RecommendedCoursesPage() {
    return (
        <div className="py-20 px-4 lg:px-6">
            <h1 className="text-3xl font-bold mb-4">دوره‌های پیشنهادی</h1>
            <DashboardCourseCardGrid courses={recommendedCourses} />
        </div>
    )
}
import { recommendedCourses } from "@/app/lib/placeholder-data";
import DashboardCourseCardGrid from "@/components/courses/lists/grids/dashboard-course-card-grid";
import { fetchLatestCourses } from "@/app/api/courses/latest-courses/route";


export default async function RecommendedCoursesPage() {
    const recommendedCourses = await fetchLatestCourses();
    console.log('Recommended courses in page:', recommendedCourses);
    return (
        <div className="px-4 lg:px-6 space-y-8">
            <h1 className="text-3xl font-bold mb-4">دوره‌های پیشنهادی</h1>
            <DashboardCourseCardGrid courses={recommendedCourses} />
        </div>
    )
}
import { dashboardEnrolledCourses } from "@/app/lib/placeholder-data";
import DashboardHorizontalCardCourseList from "@/components/courses/lists/dashboard-horizontal-card-course-list";
import { DashboardCourseType } from "@/types/course";

export const metadata = {
    title: "دوره‌های من | آکادمی کبک",
    description: "صفحه دوره‌های آموزشی در داشبورد آکادمی کبک",
}

export default function CoursesPage() {
    return (
        <div className="py-20 px-4 lg:px-6">
            <h1 className="text-3xl font-bold mb-4">دوره‌های من</h1>
            <DashboardHorizontalCardCourseList courses={dashboardEnrolledCourses} />
        </div>
    )
}
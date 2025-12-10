import { CourseCardProps } from "@/app/lib/definitions";
import { DashboardCourseCard } from "../../items/dashboard-course-card";

export default function DashboardCourseCardGrid({ courses }: { courses: CourseCardProps[] }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {courses.map(course => (
                <DashboardCourseCard
                    key={course.id}
                    id={course.id}
                    title={course.title}
                    description={course.description}
                    teacher={course.teacher}
                    imageUrl={course.imageUrl}
                />
            ))}
        </div>
    );
}
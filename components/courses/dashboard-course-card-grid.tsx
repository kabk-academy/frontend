import { DashboardCourseCard } from "./dashboard-course-card";
import { MinimalCourseType } from "@/types/course";

export default function DashboardCourseCardGrid({ courses }: { courses: MinimalCourseType[] }) {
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
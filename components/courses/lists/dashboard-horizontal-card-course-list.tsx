import { DashboardHorizontalCourseCard } from "../items/dashboard-horizontal-course-card";
import { DashboardEnrolledCourse } from "@/app/lib/definitions";

export default function DashboardHorizontalCardCourseList({ courses }: { courses: DashboardEnrolledCourse[] }) {

    return (
        <div className="flex flex-col gap-4">
            {courses.map(course => (
                <DashboardHorizontalCourseCard
                    key={course.id}
                    title={course.title}
                    description={course.description}
                    teacher={course.teacher}
                    imageUrl={course.imageUrl}
                    progress={course.progress}
                />
            ))}
        </div>
    )
}
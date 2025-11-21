import { DashboardCourseType } from "@/types/course";
import { DashboardHorizontalCourseCard } from "./dashboard-horizontal-course-card";

export default function DashboardHorizontalCardCourseList({ courses }: { courses: DashboardCourseType[] }) {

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
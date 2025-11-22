import DashboardHorizontalCardCourseList from "@/components/courses/dashboard-horizontal-card-course-list";
import { DashboardCourseType } from "@/types/course";

export const metadata = {
    title: "دوره‌های من | آکادمی کبک",
    description: "صفحه دوره‌های آموزشی در داشبورد آکادمی کبک",
}

const courses: DashboardCourseType[] = [
    {
        id: "1",
        title: "مقدمه‌ای بر طراحی گرافیک",
        description: "این دوره شما را با اصول طراحی گرافیک آشنا می‌کند.",
        teacher: "استاد احمدی",
        imageUrl: "https://picsum.photos/1600/900?random=1",
        progress: 12,
    },
    {
        id: "2",
        title: "عکاسی دیجیتال",
        description: "یاد بگیرید چگونه عکس‌های حرفه‌ای بگیرید.",
        teacher: "علی رضایی",
        imageUrl: "https://picsum.photos/1600/900?random=2",
        progress: 45,
    },
    {
        id: "3",
        title: "توسعه وب مقدماتی",
        description: "مبانی توسعه وب را بیاموزید.",
        teacher: "سارا محمدی",
        imageUrl: "https://picsum.photos/1600/900?random=3",
        progress: 78,
    },
    {
        id: "4",
        title: "مدیریت پروژه",
        description: "مهارت‌های مدیریت پروژه را تقویت کنید.",
        teacher: "Sara Mohammadi",
        imageUrl: "https://picsum.photos/1600/900?random=4",
        progress: 30,
    }
];

export default function CoursesPage() {
    return (
        <div className="py-20 px-4 lg:px-6">
            <h1 className="text-3xl font-bold mb-4">دوره‌های من</h1>
            <DashboardHorizontalCardCourseList courses={courses} />
        </div>
    )
}
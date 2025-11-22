import DashboardCourseCardGrid from "@/components/courses/dashboard-course-card-grid";

const recommendedCourses = [
    {
        id: "1",
        title: "مبانی برنامه‌نویسی با پایتون",
        description: "یادگیری اصول اولیه برنامه‌نویسی با استفاده از زبان پایتون.",
        teacher: "علی رضایی",
        imageUrl: "https://picsum.photos/1600/900?random=5",
    },
    {
        id: "2",
        title: "طراحی رابط کاربری با Figma",
        description: "آموزش طراحی رابط‌های کاربری زیبا و کاربرپسند با استفاده از Figma.",
        teacher: "سارا محمدی",
        imageUrl: "https://picsum.photos/1600/900?random=6",
    },
    {
        id: "3",
        title: "بازاریابی دیجیتال برای مبتدیان",
        description: "مبانی بازاریابی دیجیتال و استراتژی‌های موثر برای رشد کسب‌وکار آنلاین.",
        teacher: "محمد احمدی",
        imageUrl: "https://picsum.photos/1600/900?random=7",
    },
];

export default function RecommendedCoursesPage() {
    return (
        <div className="py-20 px-4 lg:px-6">
            <h1 className="text-3xl font-bold mb-4">دوره‌های پیشنهادی</h1>
            <DashboardCourseCardGrid courses={recommendedCourses} />
        </div>
    )
}
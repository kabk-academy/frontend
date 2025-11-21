import { DashboardHorizontalCourseCard } from "@/components/courses/dashboard-horizontal-course-card"

export default function CoursesPage() {
    return (
        <div className="px-4 lg:px-6">
                <h1 className="text-3xl font-bold mb-4">صفحه دوره‌ها</h1>
                <p className="text-lg text-gray-600">به صفحه دوره‌های آموزشی خوش آمدید!</p>
                <div className="mt-6 flex flex-col gap-4">
                    <DashboardHorizontalCourseCard
                        title="مقدمه‌ای بر طراحی گرافیک"
                        description="این دوره شما را با اصول طراحی گرافیک آشنا می‌کند."
                        teacher="استاد احمدی"
                        imageUrl="https://picsum.photos/1600/900?random=1"
                        progress={12}
                    />
                    <DashboardHorizontalCourseCard
                        title="عکاسی دیجیتال"
                        description="یاد بگیرید چگونه عکس‌های حرفه‌ای بگیرید."
                        teacher="علی رضایی"
                        imageUrl="https://picsum.photos/1600/900?random=2"
                        progress={45}
                    />
                    <DashboardHorizontalCourseCard
                        title="توسعه وب مقدماتی"
                        description="مبانی توسعه وب را بیاموزید."
                        teacher="سارا محمدی"
                        imageUrl="https://picsum.photos/1600/900?random=3"
                        progress={78}
                    />
                    <DashboardHorizontalCourseCard
                        title="مدیریت پروژه"
                        description="مهارت‌های مدیریت پروژه را تقویت کنید."
                        teacher="Sara Mohammadi"
                        imageUrl="https://picsum.photos/1600/900?random=4"
                        progress={30}
                    />
                </div>
        </div>
    )
}
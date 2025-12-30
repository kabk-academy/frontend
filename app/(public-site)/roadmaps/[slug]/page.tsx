import { Clock, Trophy, Video, GraduationCap } from 'lucide-react'
import { toPersianNumbers } from '@/lib/utils'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CourseCard } from '@/components/courses/items/course-card'
import { coursesService } from '@/services/content/courses.services';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';


export const metadata: Metadata = {
    title: 'جزئیات رودمپ',
    description: 'جزئیات کامل دوره آموزشی را در این صفحه مشاهده کنید.',
};

export default async function RoadmapDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;

    let roadmapData;
    try {
        roadmapData = await coursesService.getRoadmapBySlug(slug);
    } catch (error) {
        notFound();
    }

    return (
        <section className="container mx-auto px-4 py-12" dir="rtl">
            {/* Header */}
            <div className="text-center mb-16">
                <div className="flex justify-center mb-4">
                    <Trophy className="w-16 h-16 text-yellow-500" />
                </div>
                <h1 className="text-4xl font-bold mb-4">{roadmapData.title}</h1>
                <p className="text-xl text-muted-foreground mb-6">
                    {roadmapData.description}
                </p>
                <div className="flex justify-center gap-4 flex-wrap">
                    <Badge variant="outline" className="text-base px-4 py-2">
                        <Clock className="ml-2" style={{ height: 24, width: 24 }} />
                        {toPersianNumbers(roadmapData.total_hours)} ساعت
                    </Badge>
                    <Badge variant="outline" className="text-base px-4 py-2">
                        <Video className="ml-2" style={{ height: 24, width: 24 }} />
                        {toPersianNumbers(roadmapData.total_videos)} ویدیو
                    </Badge>
                    <Badge variant="outline" className="text-base px-4 py-2">
                        <GraduationCap className="ml-2" style={{ height: 24, width: 24 }} />
                        {toPersianNumbers(roadmapData.total_courses)} دوره
                    </Badge>
                </div>
            </div>

            {/* Roadmap Section */}
            <div className="relative max-w-7xl mx-auto">
                {/* Background Cane Shapes - Absolute positioned underneath */}
                <div className="absolute inset-0 top-0 left-4 right-4 pointer-events-none z-0">
                    {roadmapData.courses.map((_, index) => {
                        if (index === roadmapData.courses.length - 1) return null;


                        return (
                            <div
                                key={`cane-${index}`}
                                className="group w-full -my-4 first:mt-52 last:mb-52"
                            >
                                {/* Cane shape from left to right */}
                                <svg className='md:group-first:block hidden w-full stroke-muted' viewBox="0 0 505 255" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M502.441 2.5H96.4409" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="10 10" />
                                    <path d="M261.441 252.5H96.4409" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="10 10" />
                                    <path d="M87.4409 2.5C-25.8925 2.5 -25.8924 252.5 87.4409 252.5" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="10 10" />
                                </svg>

                                {/* Cane shape from right to left */}
                                <svg className='md:group-last:block hidden w-full stroke-muted' viewBox="0 0 505 255" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M2.50001 252.5H408.5" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="10 10" />
                                    <path d="M243.5 2.5H408.5" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="10 10" />
                                    <path d="M417.5 252.5C530.833 252.5 530.833 2.50001 417.5 2.50001" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="10 10" />
                                </svg>

                                {/* cane shape right half */}
                                <svg className='md:group-even:group-not-first:group-not-last:block hidden w-1/2 stroke-muted' viewBox="0 0 264 255" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M2.49999 252.5H167.5" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="10 10" />
                                    <path d="M2.49999 2.5H167.5" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="10 10" />
                                    <path d="M176.5 252.5C289.833 252.5 289.833 2.50001 176.5 2.50001" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="10 10" />
                                </svg>

                                {/* cane shape left half */}
                                <svg className='md:group-odd:md:group-not-first:md:group-not-last:block hidden w-1/2 stroke-muted mr-auto' viewBox="0 0 264 255" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M261.441 252.5H96.4409" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="10 10" />
                                    <path d="M261.441 2.5H96.4409" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="10 10" />
                                    <path d="M87.4409 252.5C-25.8925 252.5 -25.8924 2.50001 87.4409 2.50001" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="10 10" />
                                </svg>
                            </div>
                        );
                    })}
                </div>

                {/* Course Cards - On top of background */}
                <div className="relative z-10">
                    {roadmapData.courses.map((course, index) => {
                        return (
                            <div key={course.id} className="group my-4 md:my-28 lg:my-36">
                                {/* Course Card */}
                                <div className={`flex justify-center group-first:justify-start group-last:justify-end`}>
                                    <div className="w-full md:w-[45%]">
                                        <CourseCard
                                            id={course.id}
                                            title={course.title}
                                            slug={course.slug}
                                            imageUrl={course.cover_image_url || 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=225&fit=crop'}
                                            teachers={course.teachers}
                                            categories={course.categories}
                                            totalHours={course.total_hours}
                                        />
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Footer CTA */}
            <div className="text-center mt-16">
                <Card className="max-w-2xl mx-auto">
                    <CardHeader>
                        <CardTitle className="text-2xl">آماده شروع یادگیری هستید؟</CardTitle>
                        <CardDescription>
                            با شروع این رودمپ، مسیر خود را به سوی حرفه‌ای شدن آغاز کنید
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex gap-4 justify-center">
                            <Button size="lg">شروع یادگیری</Button>
                            <Button size="lg" variant="outline">دریافت برنامه کامل</Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </section>
    )
}

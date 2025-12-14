import { apiClient } from "@/app/lib/api-client";
import { CourseCardProps, CourseDetailsResponse } from "@/app/lib/definitions";
import { toPersianNumbers } from "@/app/lib/utils";

export async function fetchCourseDetails(slug: string): Promise<CourseDetailsResponse> {
    try {
        console.log('Fetching course details...');

        await new Promise((resolve) => setTimeout(resolve, 3000)); // Simulate network delay

        const courseDetails = await apiClient(`courses/${slug}/`);
        console.log('course fetched.');

        const response: CourseDetailsResponse = {
            course: {
                id: courseDetails.course.id,
                title: courseDetails.course.title,
                latin_title: courseDetails.course.latin_title,
                slug: courseDetails.course.slug,
                cover_image_url: courseDetails.course.cover_image_url || `https://picsum.photos/1600/900?random=${courseDetails.course.id}`,
                description: courseDetails.course.description,
                excerpt: courseDetails.course.excerpt,
                intro_video_link: courseDetails.course.intro_video_link,
                total_hours: courseDetails.course.total_hours,
                published_at: courseDetails.course.published_at,
                teachers: courseDetails.course.teachers,
                organizers: courseDetails.course.organizers,
                categories: courseDetails.course.categories,
                tags: courseDetails.course.tags,
                attributes: courseDetails.course.attributes,
                chapters: courseDetails.course.chapters,
                status: courseDetails.course.status,
                is_enrolled: courseDetails.course.is_enrolled,
                is_accessible_via_subscription: courseDetails.course.is_accessible_via_subscription,
            },
            related_courses: courseDetails.related_courses.map((item: any) => ({
                id: item.id,
                title: item.title,
                latin_title: item.latin_title,
                slug: item.slug,
                cover_image_url: item.cover_image_url || `https://picsum.photos/1600/900?random=${item.id}`,
                description: item.description,
                excerpt: item.excerpt,
                total_hours: item.total_hours,
                published_at: item.published_at,
                teachers: item.teachers,
                organizers: item.organizers,
                categories: item.categories,
                attributes: item.attributes,
                status: item.status,
            }))
        };
        // console.log('courseDetails prepared.', response);

        return response;
    } catch (error) {
        return [];
    }
    // return new Response(JSON.stringify(response), {
    //         status: 200,
    //         headers: {
    //             "Content-Type": "application/json"
    //         }
    //     });
    // } catch (error) {
    //     return new Response(JSON.stringify({ error: "Failed to fetch latest courses" }), {
    //         status: 500,
    //         headers: {
    //             "Content-Type": "application/json"
    //         }
    //     });
}
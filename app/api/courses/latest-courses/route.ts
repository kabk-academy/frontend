import { apiClient } from "@/app/lib/api-client";
import { CourseCard } from "@/app/lib/definitions";

export async function fetchLatestCourses() {
    try {
        console.log('Fetching revenue data...');

        await new Promise((resolve) => setTimeout(resolve, 3000)); // Simulate network delay

        const latestCourses = await apiClient("courses/etc/latest-courses/");

        console.log('Latest courses fetched.');

        const response: CourseCard[] = latestCourses.map((course: any) => ({
            id: course.id,
            title: course.title,
            description: course.description,
            teacher: course.teachers && course.teachers.length > 0 ? course.teachers[0].full_name : "ناشناخته",
            imageUrl: course.cover_image_url || `https://picsum.photos/1600/900?random=${course.id}`,
        }));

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
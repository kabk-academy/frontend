import { apiClient } from "@/app/lib/api-client";
import { CourseCardProps } from "@/app/lib/definitions";
import { toPersianNumbers } from "@/app/lib/utils";
import { sl } from "zod/v4/locales";

export async function fetchLatestCourses() {
    try {
        console.log('Fetching revenue data...');

        await new Promise((resolve) => setTimeout(resolve, 3000)); // Simulate network delay

        const latestCourses = await apiClient("courses/etc/latest-courses/");

        console.log('Latest courses fetched.');

        const response: CourseCardProps[] = latestCourses.map((course: any) => ({
            id: course.id,
            title: course.title,
            slug: course.slug,
            description: course.description,
            teachers: course.teachers,
            categories: course.categories,
            imageUrl: course.cover_image_url || `https://picsum.photos/1600/900?random=${course.id}`,
            total_hours: toPersianNumbers(course.total_hours),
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
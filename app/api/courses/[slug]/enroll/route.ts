import { apiClient } from "@/app/lib/api-client";

export async function postCourseEnroll(slug: string) {
    return apiClient(`courses/${slug}/enroll/`, {
        method: 'POST',
    });
}
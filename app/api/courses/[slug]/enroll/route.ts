import { apiClient } from "@/lib/api-client";

export async function postCourseEnroll(slug: string) {
    return apiClient.post(`courses/${slug}/enroll/`);
}
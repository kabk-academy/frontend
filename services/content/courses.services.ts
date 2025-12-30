import { serverApiClient } from "@/lib/server-api-client";
import { toPersianNumbers } from "@/lib/utils";
import {
    CourseDetailsResponse,
    CourseCardProps,
    CourseFilters,
    CourseCardProps as BaseCourseCardProps,
    RoadmapProps,
    RoadmapDetailResponse,
    PaginatedResponse,
    ContentListResponse,
} from "@/types";

function mapCoursesApiResponse(apiRes: Array<unknown>): Array<CourseCardProps | RoadmapProps> {
    const content: Array<BaseCourseCardProps | RoadmapProps> =
        apiRes?.map((item: any, index: number) => {
            const base = {
                id: item.id,
                title: item.title,
                slug: item.slug,
                imageUrl: item.cover_image_url || `https://picsum.photos/1600/900?random=${index}`,
                totalHours: toPersianNumbers(item.total_hours),
            };

            if (item.content_type === "course") {
                return {
                    ...base,
                    description: item.description,
                    teachers: item.teachers,
                    categories: item.categories,
                    contentType: "course" as const,
                };
            }

            return {
                ...base,
                totalVideos: item.total_videos,
                totalCourses: item.total_courses,
                contentType: "roadmap" as const,
            };
        }) || [];

    return content;
}

export const coursesService = {
    /**
     * Fetch courses with optional filters
     * GET /api/v1/courses/
     */

    

    async getCourses(filters?: CourseFilters): Promise<PaginatedResponse<ContentListResponse>> {
        try {
            const params = new URLSearchParams();

            if (filters?.category) {
                const categories = Array.isArray(filters.category) ? filters.category : [filters.category];
                categories.forEach(c => params.append('category', c));
            }
            if (filters?.organizer) {
                const organizers = Array.isArray(filters.organizer) ? filters.organizer : [filters.organizer];
                organizers.forEach(o => params.append('organizer', o));
            }
            if (filters?.type) {
                const types = Array.isArray(filters.type) ? filters.type : [filters.type];
                types.forEach(t => params.append('type', t));
            }
            if (filters?.sort) {
                params.append('sort', filters.sort);
            }
            if (filters?.page) {
                params.append('page', filters.page.toString());
            }

            const queryString = params.toString();
            const endpoint = queryString ? `courses/?${queryString}` : 'courses/';

            const res = await serverApiClient.get<PaginatedResponse<ContentListResponse>>(endpoint);
            const mappedContent = mapCoursesApiResponse(res.results.content);

            return {
                ...res,
                results: {
                    content: mappedContent,
                    metadata: res.results.metadata,
                },
            };
        } catch (error) {
            console.error("Error fetching courses:", error);
            throw error;
        }
    },

    /**
     * Fetch course details by slug
     * GET /api/v1/courses/{slug}/
     */
    async getCourseBySlug(slug: string): Promise<CourseDetailsResponse> {
        try {
            return await serverApiClient.get<CourseDetailsResponse>(`courses/${slug}/`);
        } catch (error) {
            console.error(`Error fetching course ${slug}:`, error);
            throw error;
        }
    },

    /**
     * Fetch latest courses
     * GET /api/v1/courses/etc/latest-courses/
     */
    async getLatestCourses(): Promise<CourseCardProps[]> {
        try {
            const res = await serverApiClient.get<CourseCardProps[]>('courses/etc/latest-courses/');
            mapCoursesApiResponse(res);
            return res;
        } catch (error) {
            console.error("Error fetching latest courses:", error);
            throw error;
        }
    },

    /**
     * Enroll in a course
     * POST /api/v1/courses/{slug}/enroll/
     */
    async enrollInCourse(slug: string): Promise<void> {
        try {
            await serverApiClient.post(`courses/${slug}/enroll/`);
        } catch (error) {
            console.error(`Error enrolling in course ${slug}:`, error);
            throw error;
        }
    },

    /**
     * Fetch Roadmap Details by slug
     * GET /api/v1/courses/roadmaps/{slug}/
     */
    async getRoadmapBySlug(slug: string): Promise<RoadmapDetailResponse> {
        try {
            const res = await serverApiClient.get<RoadmapDetailResponse>(`courses/roadmaps/${slug}/`);
            return res;
        } catch (error) {
            console.error(`Error fetching roadmap ${slug}:`, error);
            throw error;
        }
    },
};




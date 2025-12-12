import { apiClient } from "@/app/lib/api-client";
import { CourseCardProps, RoadmapProps, CourseListResponse, CategoryMeta, OrganizerMeta, ContentTypeMeta } from "@/app/lib/definitions";
import { toPersianNumbers } from "@/app/lib/utils";

export type CourseFilters = {
    category?: string | string[];
    organizer?: string | string[];
    type?: string | string[];
    sort?: string;
    page?: number;
};

type ApiResponse = {
    count: number;
    next: string | null;
    previous: string | null;
    results: {
        content: any[];
        metadata: {
            categories: CategoryMeta[];
            organizers: OrganizerMeta[];
            types: ContentTypeMeta[];
        };
    };
};

export async function fetchCourses(filters?: CourseFilters): Promise<CourseListResponse> {
    try {
        // Build query string from filters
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

        const data: ApiResponse = await apiClient(endpoint);

        const content: Array<CourseCardProps | RoadmapProps> = data.results.content.map((item: any, index: number) => {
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
            } else {
                return {
                    ...base,
                    totalVideos: item.total_videos,
                    totalCourses: item.total_courses,
                    contentType: "roadmap" as const,
                };
            }
        });

        return {
            count: data.count,
            next: data.next,
            previous: data.previous,
            content,
            metadata: data.results.metadata,
        };
    } catch (error) {
        console.error("Error fetching courses:", error);
        return {
            count: 0,
            next: null,
            previous: null,
            content: [],
            metadata: { categories: [], organizers: [], types: [] },
        };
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
export type DashboardEnrolledCourse = {
    id: string;
    title: string;
    description: string;
    teacher: string;
    imageUrl: string;
    progress: number;
}

type Teacher = {
    full_name: string;
}

type Category = {
    name: string;
}

export type CourseCardProps = {
    id: number;
    title: string;
    slug: string;
    description: string;
    teachers: Teacher[];
    categories?: Category[];
    imageUrl: string;
    totalHours?: string;
    contentType: "course";
}

export type RoadmapProps = {
    id: number;
    title: string;
    slug: string;
    imageUrl: string;
    totalHours?: string;
    totalVideos?: number;
    totalCourses?: number;
    contentType: "roadmap";
}

export type CategoryMeta = {
    id: number;
    name: string;
    slug: string;
}

export type OrganizerMeta = {
    id: number;
    name: string;
    slug: string;
    organization_logo_url?: string | null;
    organization_description?: string;
}

export type ContentTypeMeta = {
    id: number;
    name: string;
    slug: string;
}

export type CourseListMetadata = {
    categories: CategoryMeta[];
    organizers: OrganizerMeta[];
    types: ContentTypeMeta[];
}

export type CourseListResponse = {
    count: number;
    next: string | null;
    previous: string | null;
    content: Array<CourseCardProps | RoadmapProps>;
    metadata: CourseListMetadata;
}
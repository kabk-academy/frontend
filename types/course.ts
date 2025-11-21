// Usage: for lists
interface MinimalCourseType {
    id: string;
    title: string;
    description: string;
    teacher: string;
    imageUrl: string;
}

// Usage: for dashboard with progress
interface DashboardCourseType extends MinimalCourseType {
    progress: number;
}


export type { MinimalCourseType, DashboardCourseType };
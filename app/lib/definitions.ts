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
    id: string;
    title: string;
    slug: string;
    description: string;
    teachers: Teacher[];
    categories?: Category[];
    imageUrl: string;
    total_hours?: string;
}

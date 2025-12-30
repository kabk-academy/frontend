// Base types
export type Teacher = {
  full_name: string;
};

export type Category = {
  name: string;
};

export type Tag = {
  id: number;
  name: string;
  slug: string;
};

export type Attribute = {
  id: number;
  name: string;
  value: string;
  icon: string;
};

// Course Card types
export type CourseCardProps = {
  id: number;
  title: string;
  slug: string;
  teachers: Teacher[];
  categories?: Category[];
  imageUrl: string;
  totalHours: string;
  contentType: "course";
};

export type RoadmapProps = {
  id: number;
  title: string;
  slug: string;
  imageUrl: string;
  totalHours?: string;
  totalVideos?: number;
  totalCourses?: number;
  contentType: "roadmap";
};

// Dashboard types
export type DashboardEnrolledCourse = {
  id: string;
  title: string;
  description: string;
  teacher: string;
  imageUrl: string;
  progress: number;
};

// Metadata types
export type CategoryMeta = {
  id: number;
  name: string;
  slug: string;
};

export type OrganizerMeta = {
  id: number;
  name: string;
  slug: string;
  organization_logo_url?: string | null;
  organization_description?: string;
};

export type ContentTypeMeta = {
  id: number;
  name: string;
  slug: string;
};

export type CourseListMetadata = {
  categories: CategoryMeta[];
  organizers: OrganizerMeta[];
  types: ContentTypeMeta[];
};


export type ContentListResponse = {
  content: Array<CourseCardProps | RoadmapProps>;
  metadata: CourseListMetadata;
};

// Course Detail types
export type TeacherDetail = {
  id: number;
  full_name: string;
  avatar_url: string | null;
  biography: string;
  number_of_courses: number;
};

export type OrganizerDetail = {
  id: number;
  name: string;
  slug: string;
  organization_logo_url: string | null;
  organization_description: string;
};

export type Episode = {
  id: number;
  title: string;
  description: string;
  type: "file" | "text" | "video";
  order: number;
  duration: string | null;
  file_size: number | null;
  thumbnail: string | null;
  content_url: string | null;
  status: string;
  published_at: string;
  chapter: number;
  course: number;
  is_free: boolean;
};

export type Chapter = {
  id: number;
  title: string;
  number: number;
  episodes: Episode[];
};

export type RelatedCourse = {
  id: number;
  title: string;
  latin_title: string;
  slug: string;
  cover_image_url: string | null;
  description: string;
  excerpt: string;
  total_hours: string;
  published_at: string;
  teachers: TeacherDetail[];
  organizers: OrganizerDetail[];
  categories: Category[];
  attributes: Attribute[];
  status: string;
};

export type CourseDetail = {
  id: number;
  title: string;
  latin_title?: string;
  slug: string;
  cover_image_url: string;
  description: string;
  excerpt: string;
  intro_video_link: string;
  total_hours: string;
  published_at: string;
  teachers: TeacherDetail[];
  organizers: OrganizerDetail[];
  categories: Category[];
  tags: Tag[];
  attributes: Attribute[];
  chapters: Chapter[];
  status: string;
  is_enrolled: boolean;
  is_accessible_via_subscription: boolean;
};

export type CourseDetailsResponse = {
  course: CourseDetail;
  related_courses: RelatedCourse[];
};

// Roadmap Detail types
export type RoadmapCourse = {
  id: number;
  title: string;
  latin_title: string;
  slug: string;
  cover_image_url: string | null;
  description: string;
  excerpt: string;
  total_hours: string;
  published_at: string;
  teachers: TeacherDetail[];
  organizers: OrganizerDetail[];
  categories: Category[];
  attributes: Attribute[];
  status: string;
};

export type RoadmapDetailResponse = {
  id: number;
  title: string;
  slug: string;
  description: string;
  cover_image_url: string | null;
  status: string;
  published_at: string;
  courses: RoadmapCourse[];
  total_hours: string;
  total_videos: string;
  total_courses: string;
};

// Filter types
export type CourseFilters = {
  category?: string | string[];
  organizer?: string | string[];
  type?: string | string[];
  sort?: string;
  page?: number;
};

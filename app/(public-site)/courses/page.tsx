import { Funnel } from "lucide-react";
import { Filters } from "./components/filters";
import { CourseGrid } from "./components/course-grid";
import { CoursePagination } from "./components/course-pagination";
import { SortSelect } from "./components/sort-select";
import { CourseFilters } from "@/types";
import { coursesService } from "@/services/content/courses.services";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

type SearchParams = {
    category?: string | string[];
    organizer?: string | string[];
    type?: string | string[];
    sort?: string;
    page?: string;
};

export const metadata = {
    title: 'دوره‌ها',
    description: 'تمام دوره‌های آموزشی ارائه شده توسط آکادمی کلبک را در این صفحه مشاهده کنید.',
};

export default async function CoursesPage({
    searchParams,
}: {
    searchParams: Promise<SearchParams>;
}) {
    const params = await searchParams;

    const filters: CourseFilters = {
        category: params.category,
        organizer: params.organizer,
        type: params.type,
        sort: params.sort,
        page: params.page ? parseInt(params.page) : undefined,
    };

    const data = await coursesService.getCourses(filters);
    console.log("Courses page data:", data.results.content);

    return (
        <main className="container">
            <div className="flex items-baseline justify-between border-b border-muted pb-6 pt-24">
                <h1 className="text-4xl font-bold tracking-tight text-foreground">دوره‌‌ها</h1>

                <div className="flex items-center">
                    <SortSelect currentSort={params.sort} />
                    <Sheet>
                        <SheetTrigger
                            className="-m-2 mr-4 p-2 text-gray-400 hover:text-gray-500 sm:mr-6 lg:hidden"
                        >
                            <span className="sr-only">Filters</span>
                            <Funnel aria-hidden="true" className="h-5 w-5" />
                        </SheetTrigger>
                        <SheetContent className="z-50">
                            <Filters
                                metadata={data.results.metadata}
                                currentFilters={{
                                    category: params.category,
                                    organizer: params.organizer,
                                    type: params.type,
                                }}
                                className="md:hidden py-18 px-6"
                            />
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
            <section>
                <h2 id="products-heading" className="sr-only">
                    دوره‌ها
                </h2>


                <div className="grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-4">
                    <Filters
                        metadata={data.results.metadata}
                        currentFilters={{
                            category: params.category,
                            organizer: params.organizer,
                            type: params.type,
                        }}
                        className="hidden md:block"
                    />
                    {/* Product grid */}
                    <CourseGrid items={data.results.content} />
                </div>

                <div className="w-full" dir="ltr">
                    {/* Pagination */}
                    <CoursePagination
                        currentPage={filters.page || 1}
                        totalCount={data.count}
                        hasNext={!!data.next}
                        hasPrevious={!!data.previous}
                        searchParams={params}
                    />
                </div>

            </section>
        </main >
    );
}
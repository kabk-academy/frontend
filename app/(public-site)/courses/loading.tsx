import { Skeleton } from "@/components/ui/skeleton"
import { Funnel, LayoutGrid } from "lucide-react";
import { Filters, FiltersSkeleton } from "./components/filters";
import { array } from "zod";
import { CourseCardSkeleton } from "@/components/courses/items/course-card";

export default function CoursesLoadingPage() {

    return (
        <main className="container">
            <div className="flex items-baseline justify-between border-b border-gray-200 pb-6 pt-24">
                <h1 className="text-4xl font-bold tracking-tight text-foreground">دوره‌‌ها</h1>

                <div className="flex items-center">
                    {/* Sort Skeleton */}
                    <Skeleton className="h-8 rounded-md w-32" />

                    <button type="button" className="-m-2 mr-5 p-2 text-gray-400 hover:text-gray-500 sm:mr-7">
                        <span className="sr-only">View grid</span>
                        <LayoutGrid aria-hidden="true" className="h-5 w-5" />
                    </button>
                    <button
                        type="button"
                        // onClick={() => setMobileFiltersOpen(true)}
                        className="-m-2 mr-4 p-2 text-gray-400 hover:text-gray-500 sm:mr-6 lg:hidden"
                    >
                        <span className="sr-only">Filters</span>
                        <Funnel aria-hidden="true" className="h-5 w-5" />
                    </button>
                </div>
            </div>
            <section>
                <h2 id="products-heading" className="sr-only">
                    دوره‌ها
                </h2>


                <div className="grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-4">
                    <FiltersSkeleton />
                    {/* Product grid */}
                    <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:col-span-3 lg:gap-x-8">
                        {Array.from({ length: 6 }).map((_, index) => (
                            <CourseCardSkeleton key={index} />
                        ))}
                    </div>
                </div>

            </section>
        </main >
    );
}
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function LoadingSkeleton() {
    return (
        <section>
            <div className="mx-auto px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
                {/* Product */}
                <div className="lg:grid lg:grid-cols-7 lg:grid-rows-1 lg:gap-x-8 lg:gap-y-10 xl:gap-x-16">
                    {/* Product image */}
                    <div className="lg:col-span-4 lg:row-end-1">
                        <Skeleton className="aspect-4/3 w-full rounded-lg" />
                    </div>

                    {/* Product details */}
                    <div className="mx-auto mt-14 max-w-2xl sm:mt-16 lg:col-span-3 lg:row-span-2 lg:row-end-2 lg:mt-0 lg:max-w-none">
                        <div className="flex flex-col-reverse">
                            <div className="mt-4">
                                <Skeleton className="h-9 w-full rounded-md mb-4" />

                                <h2 id="information-heading" className="sr-only">
                                    اطلاعات دوره
                                </h2>
                                <p className="mt-2 text-sm text-muted-foreground">
                                    <Skeleton className="h-5 w-24 rounded-md" />
                                </p>
                            </div>

                            {/* <div>
                <h3 className="sr-only">Reviews</h3>
                <div className="flex items-center">
                  {[0, 1, 2, 3, 4].map((rating) => (
                    <Star
                      key={rating}
                      aria-hidden="true"
                      className={cn(
                        reviews.average > rating ? 'text-yellow-400' : 'text-gray-300',
                        'size-5 shrink-0',
                      )}
                    />
                  ))}
                </div>
                <p className="sr-only">{reviews.average} out of 5 stars</p>
              </div> */}
                        </div>

                        <p className="mt-6 text-muted-foreground">
                            <Skeleton className="h-6 w-32 rounded-md mb-4" />
                        </p>

                        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                            <Button
                                size={`lg`}
                                aria-disabled={true}
                                disabled
                            >
                                افزودن به سبد خرید
                            </Button>
                        </div>

                        <div className="mt-10 border-t border-muted-foreground pt-10">
                            <h3 className="text-sm font-medium text-foreground">
                                ویژگی‌ها
                            </h3>
                            <div className="mt-4">
                                <ul role="list" className="list-disc space-y-1 pr-5">
                                    {Array.from({ length: 3 }).map((_, index) => {
                                        return (
                                            <Skeleton
                                                key={index}
                                                className="h-6 w-1/3 rounded-md"
                                            />
                                        );
                                    })}
                                </ul>
                            </div>
                        </div>

                        <div className="mt-10 border-t border-muted-foreground pt-10">
                            <h3 className="text-sm font-medium text-foreground">توضیحات</h3>
                            <Skeleton className="mt-4 h-3.5 w-full rounded-md" />
                            <Skeleton className="mt-1 h-3.5 w-full rounded-md" />
                            <Skeleton className="mt-1 h-3.5 w-full rounded-md" />
                            <Skeleton className="mt-1 h-3.5 w-2/3 rounded-md" />
                        </div>
                        <div className="mt-10 border-t border-muted-foreground pt-10">
                            <h3 className="text-sm font-medium text-foreground">اشتراک‌گذاری</h3>
                            <ul role="list" className="mt-4 flex items-center space-x-6">
                                <li>
                                    <Skeleton className="size-6 bg-gray-400" />

                                </li>
                                <li>
                                    <Skeleton className="size-6 bg-gray-400" />

                                </li>
                                <li>
                                    <Skeleton className="size-6 bg-gray-400" />
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
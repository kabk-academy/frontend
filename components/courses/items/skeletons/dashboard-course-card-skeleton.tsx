import { cn } from "@/app/lib/utils";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function DashboardCourseCardSkeleton() {
    return (
        <Card className={cn(
            'group',
            "max-w-sm p-4 rounded-md transition-all duration-300 shadow-none",
            'gap-1',
            "hover:bg-course-bg/40 hover:ring-12 hover:ring-course-bg/40"
        )}
        >
            <CardHeader className="p-0">
                <Skeleton className="w-full aspect-video rounded-md" />
            </CardHeader>
            <CardContent className="p-0">
                <Skeleton className="h-4 w-2/2 mt-2 rounded-md" />                
                <Skeleton className="h-4 w-1/3 mt-2 rounded-md" />
            </CardContent>
            <CardFooter className="p-0">
            </CardFooter>
        </Card>
    );
}
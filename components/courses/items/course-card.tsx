"use client"

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { cn } from "@/app/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";
import { CourseCardProps } from "@/app/lib/definitions";
import { Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export function CourseCard({ title, slug, teachers, categories, imageUrl, totalHours }: Omit<CourseCardProps, 'contentType'>) {
    return (
        <Card className={cn(
            'group',
            "h-fit p-2 rounded-lg transition-all duration-300 shadow-none",
            'gap-1',
            "hover:bg-course-bg/40 hover:ring-12 hover:ring-course-bg/40"
        )}
        >
            <Link href={`/courses/${slug}`}>
                <CardHeader className="p-0">
                    <img
                        src={imageUrl}
                        alt={title}
                        className="w-full aspect-video object-cover rounded-md"
                        crossOrigin="anonymous"
                    />
                </CardHeader>
                <CardContent className="p-0">
                    <div className="flex items-center gap-2 mb-2">
                        {categories?.map((category, index) => (
                            <Badge key={index} variant={`secondary`}>{category.name}</Badge>
                        ))}
                    </div>
                    <h3 className="text-xl font-semibold mb-2 line-clamp-2">{title}</h3>
                    <div className="text-muted-foreground text-sm">{teachers.map((teacher, index) => (
                        <span key={index}>{teacher.full_name}{index < teachers.length - 1 ? " • " : ""}</span>
                    ))}
                    </div>
                </CardContent>
                <CardFooter className="p-0 mt-2 justify-start">
                    <p className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock size={12} />
                        {totalHours}
                        {" "}ساعت
                    </p>
                </CardFooter>
            </Link>
        </Card>
    );
}

export function CourseCardSkeleton() {
    return (
        <Card className={cn(
            'group',
            "p-2 rounded-lg transition-all duration-300 shadow-none",
            'gap-1',
            "hover:bg-course-bg/40 hover:ring-12 hover:ring-course-bg/40"
        )}
        >
            <CardHeader className="p-0">
                <Skeleton className="w-full aspect-video rounded-md" />
            </CardHeader>
            <CardContent className="p-0">
                <div className="flex items-center gap-2 mb-2">
                    <Skeleton className="h-5 w-16 rounded-md" />
                    <Skeleton className="h-5 w-16 rounded-md" />
                    <Skeleton className="h-5 w-16 rounded-md" />
                </div>
                <Skeleton className="h-7 w-2/2 mb-2 rounded-md" />
                <Skeleton className="h-5 w-1/3 rounded-md" />
            </CardContent>
            <CardFooter className="p-0 mt-2 justify-start">
                <Skeleton className="h-3 w-1/4 rounded-md" />
            </CardFooter>
        </Card>
    );
}
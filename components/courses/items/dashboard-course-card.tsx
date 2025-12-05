"use client"

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { cn } from "@/app/lib/utils";
import { MinimalCourseType } from "@/types/course";
import Image from "next/image";

export function DashboardCourseCard({ id, title, description, teacher, imageUrl }: MinimalCourseType) {


    return (
        <Card className={cn(
            'group',
            "max-w-sm p-4 rounded-md transition-all duration-300 shadow-none",
            'gap-1',
            "hover:bg-course-bg/40 hover:ring-12 hover:ring-course-bg/40"
        )}
        >
            <CardHeader className="p-0">
                <Image
                    src={imageUrl}
                    alt={title}
                    width={1600}
                    height={900}
                    className="w-full aspect-video object-cover rounded-md"
                    crossOrigin="anonymous"
                />
            </CardHeader>
            <CardContent className="p-0">
                <h3 className="text-xl font-semibold line-clamp-2">{title}</h3>
                <p className="text-muted-foreground text-sm">{teacher}</p>
            </CardContent>
            <CardFooter className="p-0">
            </CardFooter>
        </Card>
    );
}
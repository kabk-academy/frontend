"use client"

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { cn, getDominantColor } from "@/lib/utils";
import { useEffect, useState } from "react";

interface CourseCardProps {
    title: string;
    description: string;
    teacher: string;
    imageUrl: string;
}

export function DashboardCourseCard({ title, description, teacher, imageUrl }: CourseCardProps) {
    const [dominantColor, setDominantColor] = useState<string>('transparent');

    useEffect(() => {
        getDominantColor(imageUrl).then(color => {
            setDominantColor(color);
        });
    }, [imageUrl]);

    return (
        <Card className={cn(
            'group',
            "max-w-sm p-0 border-0 rounded-md transition-all duration-300 shadow-none",
            'gap-1',
            "hover:bg-course-bg/40 hover:ring-12 hover:ring-course-bg/40"
        )}
            style={{
                '--color-course-bg': dominantColor
            } as React.CSSProperties}
        >
            <CardHeader className="p-0">
                <img
                    src={imageUrl}
                    alt={title}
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
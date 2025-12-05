"use client"

import { Card, CardContent, CardFooter, CardHeader } from "../../ui/card";
import { cn, getDominantColor } from "@/app/lib/utils";
import { useEffect, useState } from "react";
import { Separator } from "../../ui/separator";
import { Button } from "../../ui/button";

import { toPersianNumbers } from "@/app/lib/utils";

interface CourseCardProps {
    title: string;
    description: string;
    teacher: string;
    imageUrl: string;
    progress: number;
}

export function DashboardHorizontalCourseCard({ title, description, teacher, imageUrl, progress }: CourseCardProps) {
    const [dominantColor, setDominantColor] = useState<string>('transparent');

    useEffect(() => {
        getDominantColor(imageUrl).then(color => {
            setDominantColor(color);
        });
    }, [imageUrl]);

    return (
        <Card className={cn(
            'group',
            "max-w-4xl w-full h-28 p-4 rounded-md transition-all duration-300 hover:shadow-lg",
            'flex-row items-center gap-3',
        )}
        >
            <CardHeader className="p-0 h-20 aspect-video flex flex-col">
                <img
                    src={imageUrl}
                    alt={title}
                    className="size-full object-cover rounded-md"
                    crossOrigin="anonymous"
                />
            </CardHeader>
            <CardContent className="p-0 flex-1 flex flex-col justify-center h-full">
                <div className="space-y-1">
                    <p className="text-muted-foreground text-xs space-x-2">
                        <span>{teacher}</span>
                    </p>
                    <h3 className="text-xl font-semibold line-clamp-2">{title}</h3>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <span>%{toPersianNumbers(progress.toString())}</span>
                        <div className=" relative h-1.5 w-96 bg-muted rounded-full">
                            <div style={{ width: `${progress}%` }} className={`h-1.5 bg-primary rounded-full`} />
                        </div>
                    </div>
                </div>
                <div>
                </div>
            </CardContent>
            <Separator orientation="vertical" />
            <CardFooter className="p-0">
                <Button>مشاهده</Button>
            </CardFooter>
        </Card>
    );
}
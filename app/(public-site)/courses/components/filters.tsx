"use client";

import { CourseListMetadata } from "@/app/lib/definitions";
import { Accordion, AccordionItem, AccordionContent, AccordionTrigger } from "@/components/ui/accordion"
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldGroup } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useCallback } from "react";

type FiltersProps = {
    metadata: CourseListMetadata;
    className?: string;
    currentFilters?: {
        category?: string | string[];
        organizer?: string | string[];
        type?: string | string[];
    };
};

export function Filters({ metadata, className, currentFilters }: FiltersProps) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const isChecked = (filterKey: string, value: string): boolean => {
        const currentValue = currentFilters?.[filterKey as keyof typeof currentFilters];
        if (!currentValue) return false;
        if (Array.isArray(currentValue)) {
            return currentValue.includes(value);
        }
        return currentValue === value;
    };

    const handleFilterChange = useCallback((filterKey: string, value: string, checked: boolean) => {
        const params = new URLSearchParams(searchParams.toString());
        
        // Remove page when filters change
        params.delete('page');
        
        // Get current values for this filter
        const currentValues = params.getAll(filterKey);
        
        if (checked) {
            // Add value if not already present
            if (!currentValues.includes(value)) {
                params.append(filterKey, value);
            }
        } else {
            // Remove all instances of this filter key, then re-add the ones we want
            params.delete(filterKey);
            currentValues
                .filter(v => v !== value)
                .forEach(v => params.append(filterKey, v));
        }
        
        const queryString = params.toString();
        router.push(queryString ? `${pathname}?${queryString}` : pathname);
    }, [router, pathname, searchParams]);

    return (
        <form>
            <Accordion type="multiple" defaultValue={["type", "category-meta", "organizer"]} className={`divide-y border-muted ${className}`}>
                {metadata.types && (
                    <AccordionItem value="type" className="py-6">
                        <AccordionTrigger className="group flex w-full items-center justify-between py-3 text-sm cursor-pointer hover:no-underline">
                            <h3 className="-my-3 flow-root">
                                <span className="font-medium">نوع محتوا</span>
                            </h3>
                        </AccordionTrigger >
                        <AccordionContent className="pt-6">
                            <FieldGroup className="">
                                {metadata.types.map((type, index) => (
                                    <Field key={type.id} orientation={`horizontal`}>
                                        <Checkbox
                                            checked={isChecked('type', type.slug)}
                                            onCheckedChange={(checked) => handleFilterChange('type', type.slug, !!checked)}
                                            id={`filter-type-${index}`}
                                        />
                                        <Label htmlFor={`filter-type-${index}`} className="text-sm w-full cursor-pointer">
                                            {type.name}
                                        </Label>
                                    </Field>
                                ))}
                            </FieldGroup>
                        </AccordionContent>
                    </AccordionItem>
                )}
                {metadata.categories && (
                    <AccordionItem value="category-meta" className="py-6">
                        <AccordionTrigger className="group flex w-full items-center justify-between py-3 text-sm cursor-pointer hover:no-underline">
                            <h3 className="-my-3 flow-root">
                                <span className="font-medium">دسته‌بندی‌ها</span>
                            </h3>
                        </AccordionTrigger >
                        <AccordionContent className="pt-6">
                            <FieldGroup className="">
                                {metadata.categories.map((category, index) => (
                                    <Field key={category.id} orientation={`horizontal`}>
                                        <Checkbox
                                            checked={isChecked('category', category.slug)}
                                            onCheckedChange={(checked) => handleFilterChange('category', category.slug, !!checked)}
                                            id={`filter-category-${index}`}
                                        />
                                        <Label htmlFor={`filter-category-${index}`} className="text-sm w-full cursor-pointer">
                                            {category.name}
                                        </Label>
                                    </Field>
                                ))}
                            </FieldGroup>
                        </AccordionContent>
                    </AccordionItem>
                )}
                {metadata.organizers && (
                    <AccordionItem value="organizer" className="py-6">
                        <AccordionTrigger className="group flex w-full items-center justify-between py-3 text-sm cursor-pointer hover:no-underline">
                            <h3 className="-my-3 flow-root">
                                <span className="font-medium">برگزارکننده‌ها</span>
                            </h3>
                        </AccordionTrigger >
                        <AccordionContent className="pt-6">
                            <FieldGroup className="">
                                {metadata.organizers.map((organizer, index) => (
                                    <Field key={organizer.id} orientation={`horizontal`}>
                                        <Checkbox
                                            checked={isChecked('organizer', organizer.slug)}
                                            onCheckedChange={(checked) => handleFilterChange('organizer', organizer.slug, !!checked)}
                                            id={`filter-organizer-${index}`}
                                        />
                                        <Label htmlFor={`filter-organizer-${index}`} className="text-sm w-full cursor-pointer">
                                            {organizer.name}
                                        </Label>
                                    </Field>
                                ))}
                            </FieldGroup>
                        </AccordionContent>
                    </AccordionItem>
                )}
            </Accordion>
        </form>
    );
}

export function FiltersSkeleton() {
    return (
        <div>
            <Skeleton className="h-8 w-full mb-4 rounded-md" />
            {/* 1st */}
            <Skeleton className="h-8 w-3/4 mb-4 rounded-md" />
            <Skeleton className="h-6 w-1/3 mb-2 rounded-md" />
            <Skeleton className="h-6 w-1/3 mb-2 rounded-md" />
            <Skeleton className="h-6 w-1/3 mb-2 rounded-md" />
            {/* 2nd */}
            <Skeleton className="h-8 w-3/4 mt-6 mb-4 rounded-md" />
            <Skeleton className="h-6 w-1/3 mb-2 rounded-md" />
            <Skeleton className="h-6 w-1/3 mb-2 rounded-md" />
            <Skeleton className="h-6 w-1/3 mb-2 rounded-md" />
        </div>
    );
}
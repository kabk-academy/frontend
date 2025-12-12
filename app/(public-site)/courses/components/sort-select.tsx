"use client";

import { cn } from "@/app/lib/utils";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useCallback } from "react";

const sortOptions = [
    { name: 'محبوب‌ترین', value: 'popularity' },
    { name: 'بهترین امتیاز', value: 'rating' },
    { name: 'جدیدترین', value: 'newest' },
    { name: 'قیمت: کم به زیاد', value: 'price-asc' },
    { name: 'قیمت: زیاد به کم', value: 'price-desc' },
];

type SortSelectProps = {
    currentSort?: string;
};

export function SortSelect({ currentSort }: SortSelectProps) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const handleSortChange = useCallback((value: string) => {
        const params = new URLSearchParams(searchParams.toString());

        // Remove page when sort changes
        params.delete('page');

        if (value) {
            params.set('sort', value);
        } else {
            params.delete('sort');
        }

        const queryString = params.toString();
        router.push(queryString ? `${pathname}?${queryString}` : pathname);
    }, [router, pathname, searchParams]);

    return (
        <Select value={currentSort} onValueChange={handleSortChange}>
            <SelectTrigger className="group inline-flex justify-center text-sm font-medium text-gray-700 hover:text-gray-900 w-auto gap-2 border-none shadow-none">
                <SelectValue placeholder="مرتب‌سازی" />
            </SelectTrigger>
            <SelectContent
                className="z-10 w-40 origin-top-right rounded-md bg-white ring-amber-600 shadow-2xl ring-1 ring-opacity-5"
            >
                <SelectItem value="default" className={cn(
                    !currentSort ? 'font-medium text-gray-900' : 'text-gray-500',
                    'block px-4 py-2 text-sm data-focus:bg-gray-100',
                )}>
                    پیش‌فرض
                </SelectItem>
                {sortOptions.map((option) => (
                    <SelectItem
                        key={option.value}
                        value={option.value}
                        className={cn(
                            option.value === currentSort ? 'font-medium text-gray-900' : 'text-gray-500',
                            'block px-4 py-2 text-sm data-focus:bg-gray-100',
                        )}
                    >
                        {option.name}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
}

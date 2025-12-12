"use client";

import { toPersianNumbers } from "@/app/lib/utils";
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination";
import { useRouter, usePathname } from "next/navigation";

const ITEMS_PER_PAGE = 4;

type CoursePaginationProps = {
    currentPage: number;
    totalCount: number;
    hasNext: boolean;
    hasPrevious: boolean;
    searchParams: Record<string, string | string[] | undefined>;
};

export function CoursePagination({
    currentPage,
    totalCount,
    hasNext,
    hasPrevious,
    searchParams,
}: CoursePaginationProps) {
    const router = useRouter();
    const pathname = usePathname();

    const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE);

    if (totalPages <= 1) return null;

    const buildPageUrl = (page: number) => {
        const params = new URLSearchParams();

        // Preserve existing filters
        Object.entries(searchParams).forEach(([key, value]) => {
            if (key !== 'page' && value) {
                if (Array.isArray(value)) {
                    value.forEach(v => params.append(key, v));
                } else {
                    params.append(key, value);
                }
            }
        });

        // Add page param
        if (page > 1) {
            params.set('page', page.toString());
        }

        const queryString = params.toString();
        return queryString ? `${pathname}?${queryString}` : pathname;
    };

    // Generate page numbers to display
    const getPageNumbers = () => {
        const pages: (number | 'ellipsis')[] = [];
        const showPages = 5; // Max pages to show

        if (totalPages <= showPages + 2) {
            // Show all pages if total is small
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            // Always show first page
            pages.push(1);

            if (currentPage > 3) {
                pages.push('ellipsis');
            }

            // Pages around current
            const start = Math.max(2, currentPage - 1);
            const end = Math.min(totalPages - 1, currentPage + 1);

            for (let i = start; i <= end; i++) {
                pages.push(i);
            }

            if (currentPage < totalPages - 2) {
                pages.push('ellipsis');
            }

            // Always show last page
            pages.push(totalPages);
        }

        return pages;
    };

    const pageNumbers = getPageNumbers();

    return (
        <Pagination className="mt-8 justify-center md:justify-start">
            <PaginationContent>
                <PaginationItem>
                    <PaginationPrevious
                        href={hasPrevious ? buildPageUrl(currentPage - 1) : '#'}
                        aria-disabled={!hasPrevious}
                        className={!hasPrevious ? 'pointer-events-none opacity-50' : ''}
                    />
                </PaginationItem>
                {pageNumbers.map((page, index) => (
                    <PaginationItem key={index}>
                        {page === 'ellipsis' ? (
                            <PaginationEllipsis />
                        ) : (
                            <PaginationLink
                                href={buildPageUrl(page)}
                                isActive={page === currentPage}
                            >
                                {toPersianNumbers(String(page))}
                            </PaginationLink>
                        )}
                    </PaginationItem>
                ))}
                <PaginationItem>
                    <PaginationNext
                        href={hasNext ? buildPageUrl(currentPage + 1) : '#'}
                        aria-disabled={!hasNext}
                        className={!hasNext ? 'pointer-events-none opacity-50' : ''}
                    >a</PaginationNext>
                </PaginationItem>
            </PaginationContent>
        </Pagination>
    );
}

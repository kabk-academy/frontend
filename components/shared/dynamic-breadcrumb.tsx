"use client"

import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { usePathname } from "next/navigation"
import { Fragment } from "react"
import { IconChevronLeft } from "@tabler/icons-react"

// Map of route segments to Persian labels
const labelMap: Record<string, string> = {
    'dashboard': 'داشبورد',
    'courses': 'دوره‌های من',
    'recommended-courses': 'دوره‌های پیشنهادی',
    'transactions': 'تراکنش‌ها',
    'analytics': 'آمار',
    'settings': 'تنظیمات',
    'profile': 'پروفایل',
    // Add more mappings as needed
}

// Convert segment to readable label
const formatLabel = (segment: string) => {
    // Check if we have a Persian label mapping
    if (labelMap[segment]) {
        return labelMap[segment]
    }

    // Fallback to English formatting
    return segment
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ')
}

export function DynamicBreadcrumb() {
    const pathname = usePathname()

    // Generate breadcrumb segments from pathname
    const segments = pathname.split('/').filter(Boolean)

    return (
        <Breadcrumb>
            <BreadcrumbList>
                {segments.map((segment, index) => {
                    const href = '/' + segments.slice(0, index + 1).join('/')
                    const isLast = index === segments.length - 1
                    const isFirst = index === 0

                    return (
                        <Fragment key={href}>
                            {!isFirst && (
                                <BreadcrumbSeparator>
                                    <IconChevronLeft />
                                </BreadcrumbSeparator>
                            )}
                            <BreadcrumbItem>
                                {isLast ? (
                                    <BreadcrumbPage>
                                        {formatLabel(segment)}
                                    </BreadcrumbPage>
                                ) : (
                                    <BreadcrumbLink href={href}>{formatLabel(segment)}</BreadcrumbLink>
                                )}
                            </BreadcrumbItem>
                        </Fragment>
                    )
                })}
            </BreadcrumbList>
        </Breadcrumb>
    )
}

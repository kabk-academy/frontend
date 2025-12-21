"use client"

import * as React from "react"
import { useEffect, useRef } from "react"
import Link from "next/link"
import { DotSquareIcon, EllipsisVertical, MenuIcon } from "lucide-react"
import { useIsMobile } from "@/hooks/use-mobile"
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
    navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import Image from "next/image"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { ModeToggle } from "@/components/layout/mode-toggle"
import { cn } from "@/lib/utils"
import { useSession } from "@/contexts/session-context"
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { IconCreditCard, IconLogout, IconNotification, IconUserCircle } from "@tabler/icons-react"
import { logoutAction } from "@/lib/auth-actions"

const categories: { title: string; href: string; description: string }[] = [
    {
        title: "برنامه‌نویسی",
        href: "/courses/programming",
        description:
            "آموزش زبان‌های برنامه‌نویسی از پایه تا پیشرفته شامل Python، JavaScript، Java و بیشتر.",
    },
    {
        title: "طراحی وب",
        href: "/courses/web-design",
        description:
            "طراحی و توسعه وب مدرن با HTML، CSS، React و فریمورک‌های محبوب.",
    },
    {
        title: "علم داده",
        href: "/courses/data-science",
        description:
            "تحلیل داده، یادگیری ماشین و هوش مصنوعی با ابزارهای پیشرفته.",
    },
    {
        title: "موبایل",
        href: "/courses/mobile",
        description: "توسعه اپلیکیشن‌های موبایل برای Android و iOS.",
    },
    {
        title: "DevOps",
        href: "/courses/devops",
        description:
            "آموزش Docker، Kubernetes، CI/CD و ابزارهای مدیریت زیرساخت.",
    },
    {
        title: "امنیت سایبری",
        href: "/courses/security",
        description:
            "امنیت شبکه، تست نفوذ و حفاظت از سیستم‌های اطلاعاتی.",
    },
]

export function NavigationMenuHeader() {
    const isMobile = useIsMobile()

    return (
        <NavigationMenu className={`${isMobile ? 'hidden' : ''}`} dir="rtl">
            <NavigationMenuList className="flex-wrap">
                <NavigationMenuItem>
                    <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                        <Link href="/">صفحه اصلی</Link>
                    </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                    <NavigationMenuTrigger>دسته‌بندی دوره‌ها</NavigationMenuTrigger>
                    <NavigationMenuContent>
                        <ul className="grid gap-2 sm:w-[400px] md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                            {categories.map((category) => (
                                <ListItem
                                    key={category.title}
                                    title={category.title}
                                    href={category.href}
                                >
                                    {category.description}
                                </ListItem>
                            ))}
                        </ul>
                    </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                    <NavigationMenuTrigger>درباره ما</NavigationMenuTrigger>
                    <NavigationMenuContent>
                        <ul className="grid w-[300px] gap-4 p-4">
                            <li>
                                <NavigationMenuLink asChild>
                                    <Link href="/about">
                                        <div className="font-medium">معرفی آکادمی</div>
                                        <div className="text-muted-foreground text-sm">
                                            آشنایی با تیم و چشم‌انداز ما
                                        </div>
                                    </Link>
                                </NavigationMenuLink>
                            </li>
                            <li>
                                <NavigationMenuLink asChild>
                                    <Link href="/instructors">
                                        <div className="font-medium">اساتید</div>
                                        <div className="text-muted-foreground text-sm">
                                            مدرسان با تجربه و متخصص
                                        </div>
                                    </Link>
                                </NavigationMenuLink>
                            </li>
                            <li>
                                <NavigationMenuLink asChild>
                                    <Link href="/blog">
                                        <div className="font-medium">وبلاگ</div>
                                        <div className="text-muted-foreground text-sm">
                                            مقالات و اخبار آموزشی
                                        </div>
                                    </Link>
                                </NavigationMenuLink>
                            </li>
                        </ul>
                    </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                    <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                        <Link href="/contact">تماس با ما</Link>
                    </NavigationMenuLink>
                </NavigationMenuItem>
            </NavigationMenuList>
        </NavigationMenu>
    )
}

function ListItem({
    title,
    children,
    href,
    ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
    return (
        <li {...props}>
            <NavigationMenuLink asChild>
                <Link href={href}>
                    <div className="text-sm leading-none font-medium">{title}</div>
                    <p className="text-muted-foreground line-clamp-2 text-sm leading-snug">
                        {children}
                    </p>
                </Link>
            </NavigationMenuLink>
        </li>
    )
}

function LogoHeader({ className }: { className?: string }) {
    return (
        <div className={className}>
            <Link href="/" className="flex items-center gap-3 text-xl font-medium">
                <Image
                    src="/kabk.svg"
                    alt="آکادمی کبک"
                    width={28}
                    height={28}
                />
                <p dir="rtl" aria-hidden="true">
                    <span aria-hidden="true" className="font-semibold">
                        آکادمی{" "}
                    </span>
                    <span aria-hidden="true" className="font-black">
                        کـــبـــک
                    </span>
                </p>
                <p className="sr-only">آکادمی کبک</p>
            </Link>
        </div>
    );
}

function AuthHeader({ className }: { className?: string }) {
    const { user } = useSession();
    const isMobile = useIsMobile();


    return (
        <div className={className}>
            {user ? (
                <DropdownMenu dir="rtl">
                    <DropdownMenuTrigger asChild>
                        <Button
                            size="lg"
                            variant={`ghost`}
                            className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                        >
                            <Avatar className="h-8 w-8 rounded-lg">
                                <AvatarImage src={`http://localhost:8000/${user.avatar}`} alt={user.fullName} />
                                <AvatarFallback className="rounded-lg">{user.fullName.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="grid flex-1 text-right text-sm leading-tight">
                                <span className="truncate font-medium">{user.fullName}</span>
                                <span className="text-muted-foreground truncate text-xs">
                                    {user.email}
                                </span>
                            </div>
                            <EllipsisVertical className="ml-auto size-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                        className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
                        side={"bottom"}
                        align="end"
                        sideOffset={4}
                    >
                        <DropdownMenuLabel className="p-0 font-normal">
                            <div className="flex items-center gap-2 px-1 py-1.5 text-right text-sm">
                                <Avatar className="h-8 w-8 rounded-lg">
                                    <AvatarImage src={`http://localhost:8000/${user.avatar}`} alt={user.fullName} />
                                    <AvatarFallback className="rounded-lg">{user.fullName.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div className="grid flex-1 text-right text-sm leading-tight">
                                    <span className="truncate font-medium">{user.fullName}</span>
                                    <span className="text-muted-foreground truncate text-xs">
                                        {user.email}
                                    </span>
                                </div>
                            </div>
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuGroup>
                            <DropdownMenuItem>
                                <IconUserCircle />
                                حساب کاربری
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                                <IconCreditCard />
                                صورتحساب
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                                <IconNotification />
                                اعلان‌ها
                            </DropdownMenuItem>
                        </DropdownMenuGroup>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => logoutAction()}>
                            <IconLogout />
                            خروج
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            ) : (
                <Button
                    variant="secondary"
                    className="text-sm font-medium mr-2">
                    <Link
                        href="/login"
                        className="text-sm font-medium"
                    >
                        ورود
                    </Link>
                </Button>
            )}
        </div>
    );
}

function MobileMenuHeader() {
    return (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                    <MenuIcon size={24} className="size-6" />
                </Button>
            </SheetTrigger>
            <SheetContent side="right" className="[&>button]:hidden" dir="rtl">
                <SheetTitle></SheetTitle>
                <nav className="flex flex-col gap-4 pt-8 pr-8">
                    <Link href="/" className="text-sm font-medium hover:underline">
                        صفحه اصلی
                    </Link>
                    <div className="space-y-3">
                        <p className="text-xs font-semibold text-muted-foreground">دسته‌بندی دوره‌ها</p>
                        {categories.map((category) => (
                            <Link
                                key={category.title}
                                href={category.href}
                                className="block text-sm font-medium hover:underline"
                            >
                                {category.title}
                            </Link>
                        ))}
                    </div>
                    <div className="space-y-3 pt-4 border-t">
                        <p className="text-xs font-semibold text-muted-foreground">درباره ما</p>
                        <Link href="/about" className="block text-sm font-medium hover:underline">
                            معرفی آکادمی
                        </Link>
                        <Link href="/instructors" className="block text-sm font-medium hover:underline">
                            اساتید
                        </Link>
                        <Link href="/blog" className="block text-sm font-medium hover:underline">
                            وبلاگ
                        </Link>
                    </div>
                    <Link href="/contact" className="text-sm font-medium hover:underline pt-4 border-t block">
                        تماس با ما
                    </Link>
                    <div className="pt-4 border-t">
                        <Link
                            href="/login"
                            className="text-sm font-medium underline-offset-4 hover:underline"
                        >
                            ورود
                        </Link>
                    </div>
                </nav>
            </SheetContent>
        </Sheet>
    );
}


export default function PublicSiteHeader() {
    const [isVisible, setIsVisible] = React.useState(true)
    const lastScrollY = useRef(0)
    const scrollThreshold = 4

    useEffect(() => {
        function handleScroll() {
            const currentScrollY = window.scrollY
            const scrollDelta = currentScrollY - lastScrollY.current

            if (scrollDelta > scrollThreshold) {
                setIsVisible(false)
                console.log('hide')
            }
            // Scrolling up past threshold - show
            else if (scrollDelta < -scrollThreshold) {
                setIsVisible(true)
            }

            lastScrollY.current = currentScrollY
        }

        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <header
            className={cn(
                "sticky top-0 left-0 right-0 z-50 py-3 bg-background/80 backdrop-blur-2xl transition-transform duration-300 ease-in-out",
                isVisible ? "translate-y-0" : "-translate-y-full"
            )}
        >
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8">
                <LogoHeader className="lg:basis-1/3" />
                <div className="flex-1 hidden lg:flex items-center gap-6">
                    <NavigationMenuHeader />
                    <AuthHeader className="py-2 px-4" />
                </div>
                <div className="lg:hidden order-first">
                    <MobileMenuHeader />
                </div>
                <div className="order-last">
                    <ModeToggle />
                </div>
            </div>
        </header>
    );
}
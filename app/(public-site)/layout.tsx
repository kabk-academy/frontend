"use client"

import * as React from "react"
import Link from "next/link"
import { CircleCheckIcon, CircleHelpIcon, CircleIcon } from "lucide-react"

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

export function NavigationMenuDemo() {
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

function LogoHeader({className}: {className?: string}) {
    return (
        <div className={className}>
            <Link href="/">
                <Image
                    src="/kabk.svg"
                    alt="آکادمی کبک"
                    width={40}
                    height={40}
                />
            </Link>
        </div>
    );
}

function AuthHeader({className}: {className?: string}) {
    return (
        <div className={className}>
            <Link
                href="/login"
                className="text-sm font-medium underline-offset-4 hover:underline"
            >
                ورود
            </Link>
        </div>
    );
}


function PublicSiteHeader() {
    return (
        <header className="mx-auto flex flex-row-reverse max-w-7xl items-center justify-between p-6 lg:px-8">
            <LogoHeader />
            <NavigationMenuDemo/>
            <AuthHeader />
        </header>
    );
}

export default function PublicSiteLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <PublicSiteHeader />
            {children}
        </>
    );
}

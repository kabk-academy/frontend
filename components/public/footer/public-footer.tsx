import Link from "next/link";
import Image from "next/image";
import { toPersianNumbers } from "@/app/lib/utils";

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


export default function PublicFooter() {
    return (
        <footer className="border-t mt-20 pt-10 pb-4 bg-background">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="p-6 space-y-4">
                    <Link href="/" className="flex items-center gap-3 text-2xl font-medium">
                        <Image
                            src="/kabk.svg"
                            alt="آکادمی کبک"
                            width={32}
                            height={32}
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
                    <p className="text-right">پلتفرم آموزش آنلاین برای یادگیری مهارت‌های جدید و پیشرفت در حرفه خود.</p>
                </div>
                <nav>
                    <h3 className="font-medium mb-2">دسته‌بندی‌ها</h3>
                    <ul>
                        {categories.slice(0, 4).map((category) => (
                            <li key={category.title}>
                                <Link href={category.href} className="hover:underline">
                                    {category.title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
                <nav>
                    <h3 className="font-medium mb-2">لینک‌های مفید</h3>
                    <ul>
                        <li>
                            <Link href="/about" className="hover:underline">
                                درباره ما
                            </Link>
                        </li>
                        <li>
                            <Link href="/contact" className="hover:underline">
                                تماس با ما
                            </Link>
                        </li>
                        <li>
                            <Link href="/blog" className="hover:underline">
                                وبلاگ
                            </Link>
                        </li>
                    </ul>
                </nav>
                <nav>
                    <h3 className="font-medium mb-2">تماس با ما</h3>
                    <p>ایمیل:
                        <Link href="mailto:foroutan.dev@gmail.com" className="mr-1 hover:underline">
                            foroutan.dev@gmail.com
                        </Link>
                    </p>
                    <p>تلفن:
                        <Link href="tel:+989123456789" className="mr-1 hover:underline" dir="ltr">
                            {toPersianNumbers("+98 912 345 6789")}
                        </Link>
                    </p>
                </nav>
            </div>
            <div className="mt-8 text-muted-foreground text-center text-sm">
                <p>© {new Date().getFullYear()} آکادمی کبک. تمامی حقوق محفوظ است.</p>
            </div>
        </footer>
    );
}
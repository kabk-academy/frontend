import PublicFooter from "@/components/public/footer/public-footer";
import PublicSiteHeader from "@/components/public/header/public-header";
import { Metadata } from "next";
import Link from "next/link";

function BannerHeader() {
    return (
        <div className="bg-primary/20 dark:bg-primary/20 text-primary dark:text-primary-foreground/90 px-4 py-2 text-center text-sm">
            <p>
                پلتفرم آموزش آنلاین کبک اکنون راه‌اندازی شد!{" "}
                <Link href="/about" className="underline font-medium">
                    بیشتر بدانید &larr;
                </Link>
            </p>
        </div>
    );
}

export const metadata: Metadata = {
  title: {
    template: '%s | آکادمی کلبک',
    default: 'آکادمی کلبک',
  },
  description: 'پلتفرم آموزش آنلاین کبک برای یادگیری مهارت‌های جدید در زمینه‌های مختلف فناوری و توسعه نرم‌افزار.',
  metadataBase: new URL('https://kabk-academy.foroutan.dev'),
};


export default function PublicSiteLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <BannerHeader />
            <PublicSiteHeader />
            {children}
            <PublicFooter />
        </>
    );
}

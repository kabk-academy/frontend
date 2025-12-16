import type { Metadata } from "next";
import "@/app/ui/globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { SessionWrapper } from "@/contexts/session-wrapper";
import { dana } from "./ui/fonts";

export const metadata: Metadata = {
  title: {
    template: '%s | آکادمی کلبک',
    default: 'آکادمی کلبک',
  },
  description: 'پلتفرم آموزش آنلاین کبک برای یادگیری مهارت‌های جدید در زمینه‌های مختلف فناوری و توسعه نرم‌افزار.',
  metadataBase: new URL('https://kabk-academy.foroutan.dev'),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" suppressHydrationWarning dir="rtl">
      <body
        className={`${dana.className} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <SessionWrapper>
            {children}
          </SessionWrapper>
        </ThemeProvider>
      </body>
    </html>
  );
}
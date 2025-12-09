import Link from "next/link"
import Image from "next/image"

const images = [
    "/kabk-crow.png",
    "/kabk-rooster.png",
    "/kabk-snow.png",
]

export default function AuthLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="bg-background grid min-h-svh lg:grid-cols-2" dir="rtl">
            <div className="flex flex-col gap-4 p-6 md:p-10">
                <div className="flex justify-center gap-2 md:justify-start">
                    <Link href="#" className="flex items-center gap-2 font-medium">
                        <Image
                            src="/kabk.svg"
                            alt="آکادمی کبک"
                            width={24}
                            height={24}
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
                <div className="flex flex-1 items-center justify-center">
                    <div className="w-full max-w-xs">
                        {children}
                    </div>
                </div>
            </div>
            <div className="bg-primary/20 relative hidden lg:block">
                {/* Randomly select an image from the array */}
                {images[Math.floor(Math.random() * images.length)] && (
                    <Image
                        src={images[Math.floor(Math.random() * images.length)]}
                        alt="Kabk Academy"
                        width={1000}
                        height={1000}
                        className="absolute inset-0 h-full w-full object-contain object-center dark:brightness-[0.2] dark:grayscale"
                    />
                )}
            </div>
        </div>
    );
}
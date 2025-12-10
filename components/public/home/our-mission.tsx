"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { Variants } from "framer-motion";
import Image from "next/image";

const imageVariants: Variants = {
    offScreen: { opacity: 0, x: -100 },
    onScreen: { opacity: 1, x: 0, transition: { duration: 0.5 } },
};

export function OurMission() {
    return (
        <section className="flex flex-col gap-y-8" id="our-mission">
            <h2 className="text-3xl font-semibold">ماموریت ما</h2>
            <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="flex flex-col justify-center">
                    <p className="text-lg leading-7 text-gray-700 dark:text-gray-300">
                        در آکادمی کبک، ما به دنبال ایجاد یک جامعه یادگیری پویا و فراگیر هستیم که در آن هر فرد بتواند به دانش و مهارت‌های لازم برای پیشرفت در زندگی حرفه‌ای و شخصی خود دست یابد. ما معتقدیم که آموزش باید دسترس‌پذیر، با کیفیت و متناسب با نیازهای متنوع یادگیرندگان باشد.
                    </p>
                    <p className="text-lg leading-7 text-gray-700 dark:text-gray-300">
                        از طریق ارائه دوره‌های آموزشی متنوع، منابع یادگیری به‌روز و پشتیبانی مستمر، ما تلاش می‌کنیم تا فضایی را فراهم کنیم که در آن یادگیرندگان بتوانند با انگیزه و اشتیاق به سوی اهداف خود حرکت کنند و به بهترین نسخه از خود تبدیل شوند.
                    </p>
                </div>
                <motion.div
                    initial="offScreen"
                    whileInView="onScreen"
                    viewport={{ once: true, amount: 0.5 }}
                    variants={imageVariants}
                    transition={{ duration: 0.5 }}
                    className="w-full">
                    <Image
                        src="/kabk-crow.png"
                        alt="Our Mission"
                        width={600}
                        height={600}
                        className="h-72 object-cover"
                    />
                </motion.div>
            </div>
        </section>
    );
}
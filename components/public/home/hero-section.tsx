"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden py-20 bg-background" dir="rtl">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center">
          <div className="relative mx-auto">

            <Image
              src="/kabk-snow.png"
              alt="کبک در برف"
              width={1000}
              height={600}
              className="mx-auto"
            />
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl">
            سرتو از برف بیار بیرون؛ وقت یادگیریه!
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
            پلتفرم آموزش آنلاین کبک برای یادگیری مهارت‌های جدید
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button
              className="text-white font-medium text-lg box-content"
              asChild
            >
              <Link
                href="#latest-courses"
                
                className="px-6 py-3"
              >
                مشاهده آخرین دوره‌ها
              </Link>
            </Button>
            <Button
              variant="secondary"
              className="font-medium text-lg box-content"
              asChild
            >
              <Link
                href="#about"
                className="px-6 py-3"
              >
                درباره ما
              </Link>
            </Button>
          </div>
        </motion.div >
      </div>
    </section>
  );
}
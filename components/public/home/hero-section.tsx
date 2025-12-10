"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import React from "react";
import { Snowflake } from "lucide-react";

export default function HeroSection() {
  const [snowballs, setSnowballs] = React.useState<Array<{ id: number; size: number; left: number; delay: number; duration: number; opacity: number }>>([])

  React.useEffect(() => {
    const generated = Array.from({ length: 20 }).map((_, i) => {
      const size = Math.random() * 6 + 6 // 6-12px
      return {
        id: i,
        size,
        left: Math.random() * 100,
        delay: Math.random() * 5,
        duration: Math.random() * 6 + 6, // 6-12s
        opacity: Math.random() * 0.4 + 0.8, // 0.6-1
      }
    })
    setSnowballs(generated)
  }, [])

  return (
    <section className="py-20 bg-background" dir="rtl">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center space-y-6">
          <div className="relative mx-auto">
            <div className="absolute size-full bg-[#99d2ef] mask-radial-from-0 mask-radial-to-70% overflow-hidden pointer-events-none">
              {snowballs.map((snow) => (
                <span
                  key={snow.id}
                  className="absolute rounded-full animate-snow-fall"
                  style={{
                    width: `${snow.size}px`,
                    height: `${snow.size}px`,
                    left: `${snow.left}%`,
                    top: `-${snow.size}px`,
                    background: 'white',
                    opacity: snow.opacity,
                    ['--snow-duration' as string]: `${snow.duration}s`,
                    ['--snow-delay' as string]: `${snow.delay}s`,
                  }}
                />
              ))}
            </div>
            <Image
              src="/kabk-snow.png"
              alt="کبک در برف"
              width={1000}
              height={600}
              className="mx-auto z-10 relative"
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
              className="font-medium text-lg box-content"
              variant={`secondary`}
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
              variant="default"
              className="bg-[#5e8fa8] hover:bg-[#5e8fa8]/80 font-medium text-lg box-content"
              asChild
            >
              <Link
                href="#about"
                className="px-6 py-3"
              >
                <Snowflake />
                جشنواره زمستانه
              </Link>
            </Button>
          </div>
        </motion.div >
      </div>
    </section>
  );
}
import { Instagram, Linkedin, Twitter } from 'lucide-react'
import { toPersianDate } from '@/app/lib/utils'
import { fetchCourseDetails } from '@/app/api/courses/[slug]/route'
import Image from 'next/image'
import { Button } from '@/components/ui/button'


export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const courseDetails = await fetchCourseDetails(slug);

  return {
    title: courseDetails.course.title,
    description: courseDetails.course.excerpt,
  };
}

export default async function CourseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const courseDetails = await fetchCourseDetails(slug);

  const metadata = {
    title: `${courseDetails.course.title} | آکادمی کلبک`,
    description: courseDetails.course.excerpt,
  };

  return (
    <section>
      <div className="mx-auto px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
        {/* Product */}
        <div className="lg:grid lg:grid-cols-7 lg:grid-rows-1 lg:gap-x-8 lg:gap-y-10 xl:gap-x-16">
          {/* Product image */}
          <div className="lg:col-span-4 lg:row-end-1">
            <Image
              alt={courseDetails.course.title}
              src={courseDetails.course.cover_image_url}
              width={1600}
              height={900}
              className="aspect-4/3 w-full rounded-lg bg-gray-100 object-cover"
            />
          </div>

          {/* Product details */}
          <div className="mx-auto mt-14 max-w-2xl sm:mt-16 lg:col-span-3 lg:row-span-2 lg:row-end-2 lg:mt-0 lg:max-w-none">
            <div className="flex flex-col-reverse">
              <div className="mt-4">
                <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{courseDetails.course.title}</h1>

                <h2 id="information-heading" className="sr-only">
                  اطلاعات دوره
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  {courseDetails.course.published_at ? `منتشر شده در ${toPersianDate(courseDetails.course.published_at)}` : 'تاریخ انتشار نامشخص'}
                </p>
              </div>

              {/* <div>
                <h3 className="sr-only">Reviews</h3>
                <div className="flex items-center">
                  {[0, 1, 2, 3, 4].map((rating) => (
                    <Star
                      key={rating}
                      aria-hidden="true"
                      className={cn(
                        reviews.average > rating ? 'text-yellow-400' : 'text-gray-300',
                        'size-5 shrink-0',
                      )}
                    />
                  ))}
                </div>
                <p className="sr-only">{reviews.average} out of 5 stars</p>
              </div> */}
            </div>

            <p className="mt-6 text-muted-foreground">{courseDetails.course.excerpt}</p>

            <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
              <Button
                size={`lg`}
              >
                شرکت در دوره
              </Button>
            </div>

            <div className="mt-10 border-t border-muted pt-10">
              <h3 className="text-sm font-medium text-foreground">
                ویژگی‌ها
              </h3>
              <div className="mt-4">
                <ul role="list" className="list-disc space-y-1 pr-5 text-sm/6 text-muted-foreground marker:text-muted-foreground">
                  {courseDetails.course.attributes.map((attribute) => {
                    const IconComponent = attribute.icon;
                    return (
                      <li key={attribute.id} className="pr-2">
                        <IconComponent />
                        {attribute.name}
                        {": "}
                        {attribute.value}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>


            <div className="mt-10 border-t border-muted pt-10">
              <h3 className="text-sm font-medium text-foreground">اشتراک‌گذاری</h3>
              <ul role="list" className="mt-4 flex items-center space-x-6">
                <li>
                  <a href="#" className="flex size-6 items-center justify-center text-muted-foreground">
                    <Instagram />
                  </a>
                </li>
                <li>
                  <a href="#" className="flex size-6 items-center justify-center text-muted-foreground">
                    <span className="sr-only">Share on LinkedIn</span>
                    <Linkedin />
                  </a>
                </li>
                <li>
                  <a href="#" className="flex size-6 items-center justify-center text-muted-foreground">
                    <span className="sr-only">Share on Twitter</span>
                    <Twitter />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mx-auto mt-16 w-full max-w-2xl space-y-2 *:py-4 lg:col-span-4 lg:mt-0 lg:max-w-none divide-y divide-muted">
            <div>
              <h3 className="text-sm font-medium text-foreground">توضیحات</h3>
              <p className="mt-4 text-sm text-muted-foreground">
                {courseDetails.course.description}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-foreground">
                {courseDetails.course.teachers.length > 1 ? 'مدرسین' : 'مدرس'}
                </h3>
              <p className="mt-4 text-sm text-muted-foreground">
                <ul role="list" className="list-disc space-y-1 pr-5 text-sm/6 text-muted-foreground marker:text-muted-foreground">
                  {courseDetails.course.teachers.map((teacher, index) => (
                    <li key={index}>
                      <h4 className='font-semibold text-foreground'>
                        {teacher.full_name}
                      </h4>
                      <p>
                        {teacher.biography}
                      </p>
                    </li>
                  ))}
                </ul>
              </p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-foreground">
                {courseDetails.course.organizers.length > 1 ? 'برگزارکنندگان' : 'برگزارکننده'}
                </h3>
              <p className="mt-4 text-sm text-muted-foreground">
                <ul role="list" className="list-disc space-y-1 pr-5 text-sm/6 text-muted-foreground marker:text-muted-foreground">
                  {courseDetails.course.organizers.map((organizer, index) => (
                    <li key={index}>
                      <h4 className='font-semibold text-foreground'>
                        {organizer.name}
                      </h4>
                      <p>
                        {organizer.organization_description}
                      </p>
                    </li>
                  ))}
                </ul>
              </p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-foreground">
                {courseDetails.course.categories.length > 1 ? 'دسته‌بندی‌ها' : 'دسته‌بندی'}
                </h3>
                <ul role="list" className="mt-4 flex items-center space-x-6 text-sm text-muted-foreground">
                  {courseDetails.course.categories.map((category, index) => (
                      <span key={index}>
                        {category.name}
                      </span>
                  ))}
                </ul>
            </div>
            <div>
              <h3 className="text-sm font-medium text-foreground">
                {courseDetails.course.tags.length > 1 ? 'برچسب‌ها' : 'برچسب'}
                </h3>
                <ul role="list" className="mt-4 flex items-center space-x-6 text-sm text-muted-foreground">
                  {courseDetails.course.tags.map((tag, index) => (
                    <span key={index}>
                      #{tag.name}
                    </span>
                  ))}
                </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

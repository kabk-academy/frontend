import { Fragment } from 'react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Bolt, Icon, Instagram, Linkedin, Star, StarHalf, Twitter } from 'lucide-react'
import { cn, toPersianDate } from '@/app/lib/utils'
import { fetchCourseDetails } from '@/app/api/courses/[slug]/route'
import Image from 'next/image'
import { Button } from '@/components/ui/button'

const product = {
  name: 'Application UI Icon Pack',
  version: { name: '1.0', date: 'June 5, 2021', datetime: '2021-06-05' },
  price: '$220',
  description:
    'The Application UI Icon Pack comes with over 200 icons in 3 styles: outline, filled, and branded. This playful icon pack is tailored for complex application user interfaces with a friendly and legible look.',
  highlights: [
    '200+ SVG icons in 3 unique styles',
    'Compatible with Figma, Sketch, and Adobe XD',
    'Drawn on 24 x 24 pixel grid',
  ],
  imageSrc: 'https://tailwindui.com/plus-assets/img/ecommerce-images/product-page-05-product-01.jpg',
  imageAlt: 'Sample of 30 icons with friendly and fun details in outline, filled, and brand color styles.',
}
const reviews = {
  average: 4,
  featured: [
    {
      id: 1,
      rating: 5,
      content: `
        <p>This icon pack is just what I need for my latest project. There's an icon for just about anything I could ever need. Love the playful look!</p>
      `,
      date: 'July 16, 2021',
      datetime: '2021-07-16',
      author: 'Emily Selman',
      avatarSrc:
        'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?ixlib=rb-=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=8&w=256&h=256&q=80',
    },
    {
      id: 2,
      rating: 5,
      content: `
        <p>Blown away by how polished this icon pack is. Everything looks so consistent and each SVG is optimized out of the box so I can use it directly with confidence. It would take me several hours to create a single icon this good, so it's a steal at this price.</p>
      `,
      date: 'July 12, 2021',
      datetime: '2021-07-12',
      author: 'Hector Gibbons',
      avatarSrc:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=8&w=256&h=256&q=80',
    },
    // More reviews...
  ],
}
const faqs = [
  {
    question: 'What format are these icons?',
    answer:
      'The icons are in SVG (Scalable Vector Graphic) format. They can be imported into your design tool of choice and used directly in code.',
  },
  {
    question: 'Can I use the icons at different sizes?',
    answer:
      "Yes. The icons are drawn on a 24 x 24 pixel grid, but the icons can be scaled to different sizes as needed. We don't recommend going smaller than 20 x 20 or larger than 64 x 64 to retain legibility and visual balance.",
  },
  // More FAQs...
]
const license = {
  href: '#',
  summary:
    'For personal and professional use. You cannot resell or redistribute these icons in their original or modified state.',
  content: `
    <h4>Overview</h4>
    
    <p>For personal and professional use. You cannot resell or redistribute these icons in their original or modified state.</p>
    
    <ul role="list">
    <li>You\'re allowed to use the icons in unlimited projects.</li>
    <li>Attribution is not required to use the icons.</li>
    </ul>
    
    <h4>What you can do with it</h4>
    
    <ul role="list">
    <li>Use them freely in your personal and professional work.</li>
    <li>Make them your own. Change the colors to suit your project or brand.</li>
    </ul>
    
    <h4>What you can\'t do with it</h4>
    
    <ul role="list">
    <li>Don\'t be greedy. Selling or distributing these icons in their original or modified state is prohibited.</li>
    <li>Don\'t be evil. These icons cannot be used on websites or applications that promote illegal or immoral beliefs or activities.</li>
    </ul>
  `,
}

export default async function CourseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const courseDetails = await fetchCourseDetails(slug);
  console.log('Course Details:', courseDetails);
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
                افزودن به سبد خرید
              </Button>
            </div>

            <div className="mt-10 border-t border-muted-foreground pt-10">
              <h3 className="text-sm font-medium text-foreground">
                ویژگی‌ها
              </h3>
              <div className="mt-4">
                <ul role="list" className="list-disc space-y-1 pr-5 text-sm/6 text-muted-foreground marker:text-gray-300">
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

            <div className="mt-10 border-t border-muted-foreground pt-10">
              <h3 className="text-sm font-medium text-foreground">توضیحات</h3>
              <p className="mt-4 text-sm text-muted-foreground">
                {courseDetails.course.description}
              </p>
            </div>

            <div className="mt-10 border-t border-muted-foreground pt-10">
              <h3 className="text-sm font-medium text-foreground">اشتراک‌گذاری</h3>
              <ul role="list" className="mt-4 flex items-center space-x-6">
                <li>
                  <a href="#" className="flex size-6 items-center justify-center text-gray-400 hover:text-muted-foreground">
                    <Instagram />
                  </a>
                </li>
                <li>
                  <a href="#" className="flex size-6 items-center justify-center text-gray-400 hover:text-muted-foreground">
                    <span className="sr-only">Share on LinkedIn</span>
                    <Linkedin />
                  </a>
                </li>
                <li>
                  <a href="#" className="flex size-6 items-center justify-center text-gray-400 hover:text-muted-foreground">
                    <span className="sr-only">Share on Twitter</span>
                    <Twitter />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* <div className="mx-auto mt-16 w-full max-w-2xl lg:col-span-4 lg:mt-0 lg:max-w-none">
            <Tabs>
              <div className="border-b border-gray-200">
                <TabsList className="-mb-px flex space-x-8">
                  <TabsTrigger value='cr' className="border-b-2 border-transparent py-6 text-sm font-medium whitespace-nowrap text-gray-700 hover:border-gray-300 hover:text-gray-800 data-selected:border-indigo-600 data-selected:text-indigo-600">
                    Customer Reviews
                  </TabsTrigger>
                  <TabsTrigger value='faq' className="border-b-2 border-transparent py-6 text-sm font-medium whitespace-nowrap text-gray-700 hover:border-gray-300 hover:text-gray-800 data-selected:border-indigo-600 data-selected:text-indigo-600">
                    FAQ
                  </TabsTrigger>
                  <TabsTrigger value='license' className="border-b-2 border-transparent py-6 text-sm font-medium whitespace-nowrap text-gray-700 hover:border-gray-300 hover:text-gray-800 data-selected:border-indigo-600 data-selected:text-indigo-600">
                    License
                  </TabsTrigger>
                </TabsList>
              </div>
              <TabsContent value='cr' className="-mb-10">
                <h3 className="sr-only">Customer Reviews</h3>

                {reviews.featured.map((review, reviewIdx) => (
                  <div key={review.id} className="flex space-x-4 text-sm text-muted-foreground">
                    <div className="flex-none py-10">
                      <img alt="" src={review.avatarSrc} className="size-10 rounded-full bg-gray-100" />
                    </div>
                    <div className={cn(reviewIdx === 0 ? '' : 'border-t border-gray-200', 'py-10')}>
                      <h3 className="font-medium text-gray-900">{review.author}</h3>
                      <p>
                        <time dateTime={review.datetime}>{review.date}</time>
                      </p>

                      <div className="mt-4 flex items-center">
                        {[0, 1, 2, 3, 4].map((rating) => (
                          <StarIcon
                            key={rating}
                            aria-hidden="true"
                            className={cn(
                              review.rating > rating ? 'text-yellow-400' : 'text-gray-300',
                              'size-5 shrink-0',
                            )}
                          />
                        ))}
                      </div>
                      <p className="sr-only">{review.rating} out of 5 stars</p>

                      <div
                        dangerouslySetInnerHTML={{ __html: review.content }}
                        className="mt-4 text-sm/6 text-gray-500"
                      />
                    </div>
                  </div>
                ))}
              </TabsContent>

              <TabsContent value='faq' className="text-sm text-gray-500">
                <h3 className="sr-only">Frequently Asked Questions</h3>

                <dl>
                  {faqs.map((faq) => (
                    <Fragment key={faq.question}>
                      <dt className="mt-10 font-medium text-gray-900">{faq.question}</dt>
                      <dd className="mt-2 text-sm/6 text-gray-500">
                        <p>{faq.answer}</p>
                      </dd>
                    </Fragment>
                  ))}
                </dl>
              </TabsContent>

              <TabsContent value='license' className="pt-10">
                <h3 className="sr-only">License</h3>

                <div
                  dangerouslySetInnerHTML={{ __html: license.content }}
                  className="text-sm text-gray-500 [&_h4]:mt-5 [&_h4]:font-medium [&_h4]:text-gray-900 [&_li]:pl-2 [&_li::marker]:text-gray-300 [&_p]:my-2 [&_p]:text-sm/6 [&_ul]:my-4 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5 [&_ul]:text-sm/6 [&>:first-child]:mt-0"
                />
              </TabsContent>
            </Tabs>
          </div> */}
        </div>
      </div>
    </section>
  )
}

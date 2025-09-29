"use client"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowLeft, ArrowRight, Star } from "lucide-react"
import { Button } from "@/components/ui/button"

// Book images
const book1Image =
  "https://otiktpyazqotihijbwhm.supabase.co/storage/v1/object/public/images/75005456-d497-44eb-bc0d-e77a2aadf7b4-visionary-intensity-selar.co-67744e40548ba.png"
const book2Image =
  "https://otiktpyazqotihijbwhm.supabase.co/storage/v1/object/public/images/f72a8323-1064-4a24-b8d9-174106bb9373-influence-impact-selar.co-66ededf2b0b4a.jpg"
const book3Image =
  "https://otiktpyazqotihijbwhm.supabase.co/storage/v1/object/public/images/6364b247-ab10-4ad9-a2f5-095b748f4f80-the-power-of-purposeful-l-selar.co-66eded2047904.jpg"

export default function BooksPage() {
  return (
    <div className="font-dm-sans min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-blue-900">
              EK
            </Link>
            <Link href="/" className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </div>
        </div>
      </header>

      <main className="py-12">
        {/* Hero Section */}
        <section className="container mx-auto px-6 mb-16">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-blue-900 mb-6">Published Works</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Transformative books that bridge spiritual wisdom with practical application, empowering readers to
              discover their purpose and live with greater impact.
            </p>
          </motion.div>
        </section>

        {/* Featured Books Section */}
        <section className="container mx-auto px-6 mb-16">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <BookCard
              image={book1Image}
              title="Visionary Intensity"
              description="Step into a world of clarity, purpose, and unyielding drive with Visionary Intensity, the latest masterpiece by Emeka Kalu. This transformative book equips you with the tools to break barriers, ignite your passion, and chart a path toward your goals with unwavering determination."
              link="https://selar.com/1xm156"
              featured={true}
            />

            <BookCard
              image={book2Image}
              title="Influence and Impact"
              description="Discover the art of meaningful connection and lasting legacy in Influence and Impact. Emeka Kalu reveals powerful strategies to amplify your voice, expand your reach, and create positive change in your sphere of influence, whether in business, ministry, or personal relationships."
              link="https://selar.com/86j8hr"
            />

            <BookCard
              image={book3Image}
              title="The Power of Purposeful Living"
              description="Unlock the extraordinary potential within you through The Power of Purposeful Living. This profound guide helps you align your daily actions with your deepest values, overcome obstacles with renewed focus, and create a life of significance that resonates with your true calling."
              link="https://selar.com/2v1j70"
            />
          </motion.div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 bg-gradient-to-r from-blue-50 to-indigo-50">
          <div className="container mx-auto px-6">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-blue-900 mb-4">What Readers Are Saying</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Discover how these books have transformed lives and empowered readers worldwide.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <TestimonialCard
                quote="Visionary Intensity completely changed my approach to goal-setting and personal development. The practical strategies are life-changing!"
                name="Adunni Okafor"
                title="Entrepreneur"
                rating={5}
              />
              <TestimonialCard
                quote="The Power of Purposeful Living helped me align my career with my values. I finally understand my true calling."
                name="Chinedu Okwu"
                title="Business Executive"
                rating={5}
              />
              <TestimonialCard
                quote="Influence and Impact gave me the tools to become a better leader and make a real difference in my community."
                name="Folake Adebayo"
                title="Non-Profit Director"
                rating={5}
              />
              <TestimonialCard
                quote="These books bridged the gap between my faith and my business aspirations. Emeka's wisdom is truly transformational."
                name="Kemi Adesanya"
                title="Tech Startup Founder"
                rating={5}
              />
              <TestimonialCard
                quote="Reading Emeka's work helped me discover my purpose and gave me the courage to pursue my dreams with unwavering faith."
                name="Obioma Nwankwo"
                title="Ministry Leader"
                rating={5}
              />
              <TestimonialCard
                quote="The practical insights in these books have revolutionized how I approach leadership in my organization."
                name="Tunde Bakare"
                title="Corporate Manager"
                rating={5}
              />
            </div>
          </div>
        </section>

        {/* Online Store Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-blue-900 mb-6">Visit the Online Store</h2>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Browse our complete collection of transformative books and resources. Find the perfect guide for your
                journey of personal and spiritual growth.
              </p>
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3" asChild>
                <Link href="https://selar.com/m/emeka-kalu" target="_blank" rel="noopener noreferrer">
                  Visit Online Store
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
          <div className="container mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-6">Start Your Transformation Today</h2>
              <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
                Join thousands of readers who have discovered their purpose and are living with greater impact through
                these transformative books.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 font-semibold" asChild>
                  <Link href="https://selar.com/m/emeka-kalu" target="_blank" rel="noopener noreferrer">
                    Shop Now
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/10 font-semibold bg-transparent"
                  asChild
                >
                  <Link href="/about">Learn About the Author</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  )
}

// Book card component
function BookCard({
  image,
  title,
  description,
  link,
  featured = false,
}: {
  image: string
  title: string
  description: string
  link: string
  featured?: boolean
}) {
  return (
    <motion.div
      className={`bg-white rounded-xl shadow-lg overflow-hidden ${featured ? "ring-2 ring-blue-500" : ""}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
    >
      {featured && <div className="bg-blue-500 text-white text-center py-2 text-sm font-semibold">Latest Release</div>}
      <div className="relative h-64">
        <Image src={image || "/placeholder.svg"} alt={title} fill className="object-cover" />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-blue-900 mb-3">{title}</h3>
        <p className="text-gray-700 mb-4 leading-relaxed">{description}</p>
        <Link
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center text-blue-600 font-medium hover:text-blue-800 transition-colors"
        >
          Learn More & Purchase
          <ArrowRight className="ml-2 w-4 h-4" />
        </Link>
      </div>
    </motion.div>
  )
}

// Testimonial card component
function TestimonialCard({
  quote,
  name,
  title,
  rating,
}: {
  quote: string
  name: string
  title: string
  rating: number
}) {
  return (
    <motion.div
      className="bg-white p-6 rounded-xl shadow-lg"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
    >
      <div className="flex mb-4">
        {[...Array(rating)].map((_, i) => (
          <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
        ))}
      </div>
      <p className="italic text-gray-700 mb-4 leading-relaxed">"{quote}"</p>
      <div className="flex items-center gap-3">
        <div className="bg-blue-100 rounded-full w-10 h-10 flex items-center justify-center text-blue-600 font-semibold">
          {name.charAt(0)}
        </div>
        <div>
          <p className="font-medium text-blue-900">{name}</p>
          <p className="text-sm text-gray-600">{title}</p>
        </div>
      </div>
    </motion.div>
  )
}

"use client"

import type React from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Cross, Mic, Lightbulb, ArrowLeft, Award, Users, BookOpen, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

// About section image
const aboutImage =
  "https://otiktpyazqotihijbwhm.supabase.co/storage/v1/object/public/images/f8da0e35-1222-4972-868e-1206a66007c4-IMG-20240919-WA0041.jpg"

// Additional images for the about page
const visionImage =
  "https://otiktpyazqotihijbwhm.supabase.co/storage/v1/object/public/images/230130e2-b6eb-4370-8ef0-ee244baf77e3-1692973193754.jpg"

export default function AboutPage() {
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
            <h1 className="text-4xl md:text-6xl font-bold text-blue-900 mb-6">About Emeka Kalu</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              A dynamic leader whose life mission is to empower individuals to discover and fulfill their purpose
              through faith, wisdom, and purposeful action.
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 gap-12 items-center"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={aboutImage || "/placeholder.svg"}
                alt="Emeka Kalu Portrait"
                fill
                className="object-cover"
                priority
              />
            </div>

            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-blue-900 mb-4">My Journey</h2>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  Emeka Kalu is a dynamic leader whose life mission is to empower individuals to discover and fulfill
                  their purpose. With a unique blend of spiritual insight, practical wisdom, and entrepreneurial acumen,
                  Emeka has touched countless lives across various platforms and continues to inspire transformation in
                  all who encounter his message.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Through his multifaceted approach as a pastor, speaker, and entrepreneur, Emeka bridges the gap
                  between spiritual principles and practical application, helping people navigate life's challenges with
                  faith, purpose, and strategic thinking.
                </p>
              </div>

              <div className="space-y-6">
                <RoleItem
                  icon={<Cross />}
                  title="Pastor"
                  description="Guiding spiritual growth and fostering community through faith-based leadership and biblical wisdom."
                />
                <RoleItem
                  icon={<Mic />}
                  title="Speaker"
                  description="Delivering powerful messages that inspire action, transformation, and purposeful living across diverse audiences."
                />
                <RoleItem
                  icon={<Lightbulb />}
                  title="Entrepreneur"
                  description="Building ventures that create value, empower others, and demonstrate kingdom principles in business."
                />
              </div>
            </div>
          </motion.div>
        </section>

        {/* Vision & Mission Section */}
        <section className="bg-white py-20">
          <div className="container mx-auto px-6">
            <motion.div
              className="grid md:grid-cols-2 gap-12 items-center"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div>
                <h2 className="text-3xl font-bold text-blue-900 mb-6">Vision & Mission</h2>

                <div className="space-y-8">
                  <div>
                    <h3 className="text-xl font-bold text-blue-700 mb-3 flex items-center gap-2">
                      <Heart className="w-5 h-5" />
                      Vision
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      To see a generation of purpose-driven individuals who understand their divine calling and are
                      equipped to make a lasting impact in their spheres of influence, transforming communities through
                      faith-based leadership and entrepreneurial excellence.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-blue-700 mb-3 flex items-center gap-2">
                      <BookOpen className="w-5 h-5" />
                      Mission
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      To empower individuals through practical teaching, mentorship, and resources that bridge spiritual
                      principles with real-world application, helping them discover their purpose, develop their
                      potential, and deploy their gifts for maximum kingdom impact.
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
                <Image src={visionImage || "/placeholder.svg"} alt="Emeka Kalu Vision" fill className="object-cover" />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Core Values Section */}
        <section className="py-20 bg-gradient-to-r from-blue-50 to-indigo-50">
          <div className="container mx-auto px-6">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-blue-900 mb-4">Core Values</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                The foundational principles that guide every aspect of ministry, business, and personal life.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <ValueCard
                icon={<Cross />}
                title="Faith"
                description="Unwavering trust in God's plan and promises, serving as the foundation for all decisions and actions."
              />
              <ValueCard
                icon={<Lightbulb />}
                title="Excellence"
                description="Pursuing the highest standards in all endeavors, reflecting God's character through quality and integrity."
              />
              <ValueCard
                icon={<Users />}
                title="Empowerment"
                description="Investing in others' growth and success, creating platforms for people to discover and fulfill their potential."
              />
              <ValueCard
                icon={<Award />}
                title="Impact"
                description="Making a meaningful difference in communities and lives through purposeful action and service."
              />
            </div>
          </div>
        </section>

        {/* Personal Background Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <motion.div
              className="max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-blue-900 mb-8 text-center">Personal Background</h2>

              <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                <p>
                  Born with a heart for service and a mind for strategy, Emeka Kalu's journey began with a deep
                  conviction that every individual has a unique purpose designed by God. This belief has shaped his
                  approach to ministry, business, and personal relationships, creating a holistic framework for living
                  that integrates faith with practical wisdom.
                </p>

                <p>
                  Throughout his career, Emeka has demonstrated an exceptional ability to connect with people from all
                  walks of life, translating complex spiritual concepts into actionable insights that produce tangible
                  results. His entrepreneurial ventures reflect his commitment to creating value while maintaining
                  ethical standards and kingdom principles.
                </p>

                <p>
                  As an author, Emeka has penned several transformative books that have impacted thousands of readers
                  worldwide. His writing style combines theological depth with practical application, making profound
                  truths accessible to everyday believers seeking to live with greater purpose and impact.
                </p>

                <p>
                  Beyond his professional achievements, Emeka is passionate about mentoring the next generation of
                  leaders, believing that true success is measured not just by personal accomplishments but by the
                  legacy of empowered individuals who continue the work of transformation in their own spheres of
                  influence.
                </p>
              </div>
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
              <h2 className="text-3xl font-bold mb-6">Ready to Discover Your Purpose?</h2>
              <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
                Join thousands who have been empowered to live with greater purpose, impact, and fulfillment.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 font-semibold" asChild>
                  <Link href="/books">Explore Books</Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/10 font-semibold bg-transparent"
                  asChild
                >
                  <Link href="/booking">Book Speaking Engagement</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  )
}

// Role item component
function RoleItem({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <motion.div
      className="flex items-start gap-4"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true, margin: "-50px" }}
    >
      <div className="bg-blue-100 p-3 rounded-full text-blue-600 flex-shrink-0">{icon}</div>
      <div>
        <h3 className="text-xl font-bold text-blue-900 mb-2">{title}</h3>
        <p className="text-gray-700 leading-relaxed">{description}</p>
      </div>
    </motion.div>
  )
}

// Value card component
function ValueCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <motion.div
      className="bg-white p-6 rounded-xl shadow-lg text-center"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
    >
      <div className="bg-blue-100 p-4 rounded-full text-blue-600 w-16 h-16 flex items-center justify-center mx-auto mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-blue-900 mb-3">{title}</h3>
      <p className="text-gray-700 leading-relaxed">{description}</p>
    </motion.div>
  )
}

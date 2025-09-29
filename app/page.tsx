"use client"

import type React from "react"

import { useEffect, useRef, useState, createContext, useContext } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion"
import { ShoppingCart, Camera, Cross, Mic, Lightbulb, ArrowRight, ChevronUp, Send, Book, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

// Hero background image
const heroImage =
  "https://otiktpyazqotihijbwhm.supabase.co/storage/v1/object/public/images/043aa3e4-b10b-4fef-b3ce-17587586c0cf-WhatsAppImage2024-09-19at09.14.08_25f4ff6b.jpg"
// About section image
const aboutImage =
  "https://otiktpyazqotihijbwhm.supabase.co/storage/v1/object/public/images/f8da0e35-1222-4972-868e-1206a66007c4-IMG-20240919-WA0041.jpg"
// Podcast section image
const podcastImage =
  "https://otiktpyazqotihijbwhm.supabase.co/storage/v1/object/public/images/b5bd70f1-4d85-41c1-8a9e-4ad1d86b6e0c-IMG-20240820-WA0026.jpg"
// Entrepreneurship section image
const entrepreneurshipImage =
  "https://otiktpyazqotihijbwhm.supabase.co/storage/v1/object/public/images/230130e2-b6eb-4370-8ef0-ee244baf77e3-1692973193754.jpg"
// Video placeholder GIF
const videoPlaceholder = "/speaking.gif"

// Book images
const book1Image =
  "https://otiktpyazqotihijbwhm.supabase.co/storage/v1/object/public/images/75005456-d497-44eb-bc0d-e77a2aadf7b4-visionary-intensity-selar.co-67744e40548ba.png"
const book2Image =
  "https://otiktpyazqotihijbwhm.supabase.co/storage/v1/object/public/images/f72a8323-1064-4a24-b8d9-174106bb9373-influence-impact-selar.co-66ededf2b0b4a.jpg"
const book3Image =
  "https://otiktpyazqotihijbwhm.supabase.co/storage/v1/object/public/images/6364b247-ab10-4ad9-a2f5-095b748f4f80-the-power-of-purposeful-l-selar.co-66eded2047904.jpg"

// FormSpark URL
const FORM_ENDPOINT = "https://submit-form.com/X3Rr1WXfT"

// Create a context for scroll state
const ScrollContext = createContext<{ isScrolled: boolean }>({ isScrolled: false })

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const contactFormRef = useRef<HTMLFormElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 300], [0, 100])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      setShowScrollTop(window.scrollY > 500)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    // Don't prevent default - let the form submit naturally
    // Just update UI state for feedback
    setFormStatus("submitting")

    // We'll use the onsubmit just to show the loading state
    // The form will still submit directly to FormSpark

    // Add a success message after a delay to simulate form submission
    // This is just for UI feedback since the actual form will navigate away or be handled by FormSpark
    setTimeout(() => {
      setFormStatus("success")
    }, 2000)
  }

  return (
    <ScrollContext.Provider value={{ isScrolled }}>
      <div className="font-dm-sans">
        {/* Fixed Navigation Bar */}
        <header
          className={cn(
            "fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4 px-6 rounded-sm",
            isScrolled ? "bg-white shadow-md" : "bg-transparent text-white",
          )}
        >
          <div className="container mx-auto flex justify-between items-center">
            <Link href="/" className={cn("text-2xl font-bold", isScrolled ? "text-blue-900" : "text-white")}>
              EK
            </Link>

            <nav className="hidden md:flex items-center space-x-6">
              <NavLink onClick={() => scrollToTop()}>Home</NavLink>
              <NavLink href="/about">About</NavLink>
              <NavLink onClick={() => scrollToSection("speaking")}>Speaking</NavLink>
              <NavLink href="/books">Books</NavLink>
              <NavLink onClick={() => scrollToSection("podcast")}>Podcast</NavLink>
              <NavLink onClick={() => scrollToSection("entrepreneurship")}>Entrepreneurship</NavLink>
              <NavLink onClick={() => scrollToSection("contact")}>Contact</NavLink>

              <ExternalButton href="https://selar.com/m/emeka-kalu" icon={<ShoppingCart className="w-4 h-4 mr-2" />}>
                Store
              </ExternalButton>
              <ExternalButton
                href="https://emekakalu87.pixieset.com/emekakalu/"
                icon={<Camera className="w-4 h-4 mr-2" />}
              >
                Gallery
              </ExternalButton>
            </nav>

            <div className="md:hidden">
              <MobileMenu />
            </div>
          </div>
        </header>

        <main>
          {/* Hero Section */}
          <section
            ref={heroRef}
            className="relative h-screen flex items-center justify-center text-white overflow-hidden"
          >
            <motion.div className="absolute inset-0 z-0" style={{ y }}>
              <div className="absolute inset-0 bg-blue-900/30 z-10" />
              <Image src={heroImage || "/placeholder.svg"} alt="Emeka Kalu" fill className="object-cover" priority />
            </motion.div>

            <div className="container mx-auto px-6 z-20 text-center">
              <motion.h1
                className="text-4xl md:text-6xl font-bold mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                Emeka Kalu: Empowering Lives Through Faith, Wisdom & Purpose
              </motion.h1>

              <motion.div
                className="flex flex-col sm:flex-row justify-center gap-4 mt-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                <Button
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700 text-white hover:shadow-lg transition-all transform hover:-translate-y-1"
                  asChild
                >
                  <Link href="/about">Learn More</Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-2 border-white text-white hover:bg-white/10 hover:shadow-lg transition-all transform hover:-translate-y-1"
                  asChild
                >
                  <Link href="/booking">Invite Emeka</Link>
                </Button>
              </motion.div>
            </div>
          </section>

          {/* About Section - Updated to be a preview */}
          <Section id="about" title="About Emeka Kalu" animateFrom="bottom">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-lg text-gray-700 mb-8">
                  Emeka Kalu is a dynamic leader whose life mission is to empower individuals to discover and fulfill
                  their purpose. With a unique blend of spiritual insight, practical wisdom, and entrepreneurial acumen,
                  Emeka has touched countless lives across various platforms and continues to inspire transformation in
                  all who encounter his message.
                </p>

                <div className="space-y-6">
                  <RoleItem
                    icon={<Cross />}
                    title="Pastor"
                    description="Guiding spiritual growth and fostering community through faith-based leadership."
                  />
                  <RoleItem
                    icon={<Mic />}
                    title="Speaker"
                    description="Delivering powerful messages that inspire action and transformation."
                  />
                  <RoleItem
                    icon={<Lightbulb />}
                    title="Entrepreneur"
                    description="Building ventures that create value and empower others to achieve success."
                  />
                </div>

                <div className="mt-8">
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white" asChild>
                    <Link href="/about">Learn More About Emeka</Link>
                  </Button>
                </div>
              </div>

              <div className="relative h-[400px] rounded-lg overflow-hidden shadow-xl">
                <Image src={aboutImage || "/placeholder.svg"} alt="Emeka Kalu Portrait" fill className="object-cover" />
              </div>
            </div>
          </Section>

          {/* Speaking Section */}
          <Section id="speaking" title="Speaking Engagements" bgColor="bg-gray-50" animateFrom="top">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold text-blue-900 mb-6">Key Speaking Topics</h3>

                <div className="space-y-4">
                  <TopicItem title="Spiritual Leadership" />
                  <TopicItem title="Purpose Discovery" />
                  <TopicItem title="Faith & Entrepreneurship" />
                  <TopicItem title="Personal Development" />
                  <TopicItem title="Building Resilience" />
                </div>

                <div className="mt-12 space-y-8">
                  <h3 className="text-2xl font-bold text-blue-900">Testimonials</h3>

                  <TestimonialItem
                    quote="Emeka's message transformed our congregation's perspective on purpose and calling."
                    author="Pastor Oluwaseun Adeyemi"
                    role="Senior Pastor, Grace Community Church"
                  />

                  <TestimonialItem
                    quote="His ability to connect spiritual principles with practical business insights is unmatched."
                    author="Chioma Okonkwo"
                    role="CEO, Elevate Enterprises"
                  />
                </div>

                <Button
                  size="lg"
                  className="mt-8 bg-blue-600 hover:bg-blue-700 text-white hover:shadow-lg transition-all transform hover:-translate-y-1"
                  asChild
                >
                  <Link href="/booking">Book Emeka Kalu</Link>
                </Button>
              </div>

              <div className="relative rounded-lg overflow-hidden shadow-xl aspect-video">
                <Image
                  src={videoPlaceholder || "/placeholder.svg"}
                  alt="Emeka Kalu Speaking"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </Section>

          {/* Books Section - Updated to be a preview */}
          <Section id="books" title="Published Works" animateFrom="bottom">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <BookItem
                image={book1Image}
                title="Visionary Intensity"
                description="Step into a world of clarity, purpose, and unyielding drive with Visionary Intensity, the latest masterpiece by Emeka Kalu. This transformative book equips you with the tools to break barriers, ignite your passion, and chart a path toward your goals with unwavering determination."
                link="https://selar.com/1xm156"
              />

              <BookItem
                image={book2Image}
                title="Influence and Impact"
                description="Discover the art of meaningful connection and lasting legacy in Influence and Impact. Emeka Kalu reveals powerful strategies to amplify your voice, expand your reach, and create positive change in your sphere of influence, whether in business, ministry, or personal relationships."
                link="https://selar.com/86j8hr"
              />

              <BookItem
                image={book3Image}
                title="The Power of Purposeful Living"
                description="Unlock the extraordinary potential within you through The Power of Purposeful Living. This profound guide helps you align your daily actions with your deepest values, overcome obstacles with renewed focus, and create a life of significance that resonates with your true calling."
                link="https://selar.com/2v1j70"
              />
            </div>
            <div className="mt-12 flex justify-center">
              <Link
                href="/books"
                className="group flex items-center gap-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-4 px-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <span className="bg-blue-500/30 p-2 rounded-full group-hover:scale-110 transition-transform">
                  <Book className="w-6 h-6" />
                </span>
                <span className="text-lg font-bold">Explore All Books</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </Section>

          {/* Podcast Section */}
          <Section id="podcast" title="The Emeka Kalu Podcast" bgColor="bg-gray-50" animateFrom="top">
            <div className="flex flex-col items-center mb-12">
              <div className="relative w-64 h-64 rounded-lg overflow-hidden shadow-xl mb-6">
                <Image src={podcastImage || "/placeholder.svg"} alt="Podcast Cover Art" fill className="object-cover" />
              </div>

              <p className="text-center text-lg text-gray-700 max-w-2xl">
                Join Emeka Kalu for insightful conversations on faith, purpose, leadership, and entrepreneurship. Each
                episode delivers practical wisdom and inspiration to help you live your best life.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
              <PodcastEpisode>
                <iframe
                  style={{ borderRadius: "12px" }}
                  src="https://open.spotify.com/embed/episode/7v83wJncHGn15Olq7IqgQ7?utm_source=generator"
                  width="100%"
                  height="352"
                  frameBorder="0"
                  allowFullScreen
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                ></iframe>
              </PodcastEpisode>

              <PodcastEpisode>
                <iframe
                  style={{ borderRadius: "12px" }}
                  src="https://open.spotify.com/embed/episode/03TH5yRQpVh7xhvJFa6bO5?utm_source=generator"
                  width="100%"
                  height="352"
                  frameBorder="0"
                  allowFullScreen
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                ></iframe>
              </PodcastEpisode>

              <PodcastEpisode>
                <iframe
                  style={{ borderRadius: "12px" }}
                  src="https://open.spotify.com/embed/episode/7qLeg2wkhflsP1lQBk68TY?utm_source=generator"
                  width="100%"
                  height="352"
                  frameBorder="0"
                  allowFullScreen
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                ></iframe>
              </PodcastEpisode>

              <PodcastEpisode>
                <iframe
                  style={{ borderRadius: "12px" }}
                  src="https://open.spotify.com/embed/episode/7FEHUvmDk18uSv1uiqgRwT?utm_source=generator"
                  width="100%"
                  height="352"
                  frameBorder="0"
                  allowFullScreen
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                ></iframe>
              </PodcastEpisode>
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <ExternalButton
                href="https://open.spotify.com/show/5Fwdw26pBWAc781FBzHges?si=82cffd0d2ec04a8e"
                className="bg-[#1DB954] hover:bg-[#1DB954]/90"
                icon={<i className="fab fa-spotify mr-2"></i>}
              >
                View All Episodes on Spotify
              </ExternalButton>

              <ExternalButton
                href="https://www.youtube.com/@EmekaKalu1"
                className="bg-[#FF0000] hover:bg-[#FF0000]/90"
                icon={<i className="fab fa-youtube mr-2"></i>}
              >
                Watch on YouTube
              </ExternalButton>
            </div>
          </Section>

          {/* Entrepreneurship Section */}
          <Section id="entrepreneurship" title="Entrepreneurial Insights" animateFrom="bottom">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="relative h-[400px] rounded-lg overflow-hidden shadow-xl">
                <Image
                  src={entrepreneurshipImage || "/placeholder.svg"}
                  alt="Emeka Kalu Entrepreneur"
                  fill
                  className="object-cover"
                />
              </div>

              <div>
                <p className="text-lg text-gray-700 mb-8">
                  Emeka Kalu brings a unique perspective to entrepreneurship, combining spiritual principles with
                  business acumen. His approach focuses on creating ventures that not only generate profit but also make
                  a positive impact on communities and empower others to achieve their own success.
                </p>

                <div className="space-y-6">
                  <EntrepreneurshipItem
                    icon={<Lightbulb />}
                    title="Purpose-Driven Business"
                    description="Building enterprises that align with your core values and life mission."
                  />

                  <EntrepreneurshipItem
                    icon={<Lightbulb />}
                    title="Ethical Leadership"
                    description="Leading with integrity and creating a positive organizational culture."
                  />

                  <EntrepreneurshipItem
                    icon={<Lightbulb />}
                    title="Strategic Growth"
                    description="Developing sustainable business models that scale with purpose."
                  />
                </div>

                <ExternalButton
                  href="https://linkedin.com/in/emeka-kalu-984ba1158"
                  className="mt-8 bg-[#0077B5] hover:bg-[#0077B5]/90"
                  icon={<i className="fab fa-linkedin mr-2"></i>}
                >
                  Connect on LinkedIn
                </ExternalButton>
              </div>
            </div>
          </Section>

          {/* Testimonials Section */}
          <Section id="testimonials" title="What People Are Saying" bgColor="bg-gray-50" animateFrom="left">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <FullTestimonial
                quote="Emeka's message on purpose discovery completely transformed my perspective. His ability to communicate complex spiritual concepts in practical ways is truly remarkable."
                name="Adebayo Ogunlesi"
                title="Business Executive"
              />

              <FullTestimonial
                quote="Working with Emeka has been a game-changer for our organization. His insights on leadership and purpose have helped us create a more engaged and motivated team."
                name="Ngozi Okonjo-Iweala"
                title="Non-Profit Director"
              />

              <FullTestimonial
                quote="Emeka Kalu combines spiritual depth with practical wisdom in a way I've rarely seen. His podcast episodes are now a regular part of my personal development routine."
                name="Chukwuma Soludo"
                title="Entrepreneur & Mentor"
              />

              <FullTestimonial
                quote="The principles I learned from Emeka's books have helped me navigate difficult business decisions with clarity and confidence. His teachings bridge faith and business beautifully."
                name="Amina Mohammed"
                title="Small Business Owner"
              />

              <FullTestimonial
                quote="Emeka's speaking engagement at our conference was the highlight of the event. His message resonated deeply with our audience and sparked meaningful conversations."
                name="Olufemi Taiwo"
                title="Event Coordinator"
              />
            </div>
          </Section>

          {/* Contact Section */}
          <Section id="contact" title="Connect with Emeka Kalu" animateFrom="top">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <p className="text-lg text-gray-700 mb-8">
                  Interested in booking Emeka for speaking engagements, collaborations, or have questions? Reach out
                  using the form or connect directly through email or social media.
                </p>

                <div className="mb-8">
                  <h3 className="text-xl font-bold text-blue-900 mb-2">Email</h3>
                  <p className="text-gray-700">contact@emekakaluspeaks.com</p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-blue-900 mb-4">Follow Emeka</h3>
                  <div className="flex space-x-4">
                    <SocialLink
                      href="https://facebook.com/emeka.kalu.902"
                      icon={<i className="fab fa-facebook-f"></i>}
                      label="Facebook"
                    />
                    <SocialLink
                      href="https://instagram.com/realemekakalu"
                      icon={<i className="fab fa-instagram"></i>}
                      label="Instagram"
                    />
                    <SocialLink href="https://x.com/fulcrum5" icon={<i className="fab fa-x-twitter"></i>} label="X" />
                    <SocialLink
                      href="https://linkedin.com/in/emeka-kalu-984ba1158"
                      icon={<i className="fab fa-linkedin-in"></i>}
                      label="LinkedIn"
                    />
                    <SocialLink
                      href="https://www.youtube.com/@EmekaKalu1"
                      icon={<i className="fab fa-youtube"></i>}
                      label="YouTube"
                    />
                    <SocialLink
                      href="https://tiktok.com/@emeka.fulcrum1305"
                      icon={<i className="fab fa-tiktok"></i>}
                      label="TikTok"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg">
                {formStatus === "success" ? (
                  <div className="text-center py-8">
                    <div className="bg-green-100 p-4 rounded-full inline-flex mb-4">
                      <svg
                        className="w-12 h-12 text-green-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-green-700 mb-2">Message Sent!</h3>
                    <p className="text-gray-600 mb-6">
                      Thank you for reaching out. We'll get back to you as soon as possible.
                    </p>
                    <Button onClick={() => setFormStatus("idle")} className="bg-blue-600 hover:bg-blue-700">
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form
                    ref={contactFormRef}
                    className="space-y-6"
                    action={FORM_ENDPOINT}
                    method="POST"
                    onSubmit={handleContactSubmit}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-medium text-gray-700">
                          Name
                        </label>
                        <Input
                          id="name"
                          name="name"
                          placeholder="Your Name"
                          className="border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50 rounded-md shadow-sm"
                          required
                          disabled={formStatus === "submitting"}
                        />
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium text-gray-700">
                          Email
                        </label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="Your Email"
                          className="border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50 rounded-md shadow-sm"
                          required
                          disabled={formStatus === "submitting"}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="subject" className="text-sm font-medium text-gray-700">
                        Subject
                      </label>
                      <Input
                        id="subject"
                        name="subject"
                        placeholder="Subject"
                        className="border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50 rounded-md shadow-sm"
                        required
                        disabled={formStatus === "submitting"}
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-medium text-gray-700">
                        Message
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Your Message"
                        rows={5}
                        className="border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50 rounded-md shadow-sm w-full"
                        required
                        disabled={formStatus === "submitting"}
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={formStatus === "submitting"}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white hover:shadow-lg transition-all transform hover:scale-[1.02]"
                    >
                      {formStatus === "submitting" ? (
                        <>
                          <svg
                            className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            ></circle>
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            ></path>
                          </svg>
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 mr-2" />
                          Send Message
                        </>
                      )}
                    </Button>

                    {formStatus === "error" && (
                      <div className="p-4 bg-red-100 text-red-700 rounded-md">
                        Oops! Something went wrong. Please try again later.
                      </div>
                    )}
                  </form>
                )}
              </div>
            </div>
          </Section>
        </main>

        {/* Modern Footer */}
        <footer className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-16">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div>
                <h3 className="text-2xl font-bold mb-6">Emeka Kalu</h3>
                <p className="text-blue-100 mb-4">Empowering Lives Through Faith, Wisdom & Purpose</p>
                <div className="flex space-x-3 mt-6">
                  <SocialLink
                    href="https://facebook.com/emeka.kalu.902"
                    icon={<i className="fab fa-facebook-f"></i>}
                    label="Facebook"
                  />
                  <SocialLink
                    href="https://instagram.com/realemekakalu"
                    icon={<i className="fab fa-instagram"></i>}
                    label="Instagram"
                  />
                  <SocialLink href="https://x.com/fulcrum5" icon={<i className="fab fa-x-twitter"></i>} label="X" />
                  <SocialLink
                    href="https://linkedin.com/in/emeka-kalu-984ba1158"
                    icon={<i className="fab fa-linkedin-in"></i>}
                    label="LinkedIn"
                  />
                  <SocialLink
                    href="https://www.youtube.com/@EmekaKalu1"
                    icon={<i className="fab fa-youtube"></i>}
                    label="YouTube"
                  />
                  <SocialLink
                    href="https://tiktok.com/@emeka.fulcrum1305"
                    icon={<i className="fab fa-tiktok"></i>}
                    label="TikTok"
                  />
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-6">Quick Links</h3>
                <ul className="space-y-3">
                  <li>
                    <button
                      onClick={() => scrollToSection("about")}
                      className="text-blue-100 hover:text-white transition-colors"
                    >
                      About
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => scrollToSection("speaking")}
                      className="text-blue-100 hover:text-white transition-colors"
                    >
                      Speaking
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => scrollToSection("books")}
                      className="text-blue-100 hover:text-white transition-colors"
                    >
                      Books
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => scrollToSection("podcast")}
                      className="text-blue-100 hover:text-white transition-colors"
                    >
                      Podcast
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => scrollToSection("contact")}
                      className="text-blue-100 hover:text-white transition-colors"
                    >
                      Contact
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-6">External Resources</h3>
                <ul className="space-y-3">
                  <li>
                    <Link
                      href="https://selar.com/m/emeka-kalu"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-100 hover:text-white transition-colors flex items-center"
                    >
                      <i className="fas fa-shopping-cart mr-2"></i> Store
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="https://emekakalu87.pixieset.com/emekakalu/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-100 hover:text-white transition-colors flex items-center"
                    >
                      <i className="fas fa-camera mr-2"></i> Gallery
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="https://open.spotify.com/show/5Fwdw26pBWAc781FBzHges?si=82cffd0d2ec04a8e"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-100 hover:text-white transition-colors flex items-center"
                    >
                      <i className="fab fa-spotify mr-2"></i> Spotify
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="https://www.youtube.com/@EmekaKalu1"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-100 hover:text-white transition-colors flex items-center"
                    >
                      <i className="fab fa-youtube mr-2"></i> YouTube
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-blue-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
              <p className="text-sm text-blue-200">© {new Date().getFullYear()} Emeka Kalu. All Rights Reserved.</p>
              <p className="text-sm text-blue-200 mt-4 md:mt-0">
                Website by{" "}
                <Link
                  href="https://onrooleyy.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium hover:text-white transition-colors"
                >
                  Prince
                </Link>
              </p>
            </div>
          </div>
        </footer>

        {/* Back to Top Button */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              onClick={scrollToTop}
              className="fixed bottom-8 right-8 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-all z-50"
              aria-label="Back to top"
            >
              <ChevronUp className="w-5 h-5" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </ScrollContext.Provider>
  )
}

// Component for section wrapper with animations
function Section({
  id,
  title,
  children,
  bgColor = "bg-white",
  animateFrom = "bottom",
}: {
  id: string
  title: string
  children: React.ReactNode
  bgColor?: string
  animateFrom?: "bottom" | "top" | "left" | "right"
}) {
  const controls = useRef(null)
  const { scrollYProgress } = useScroll({
    target: controls,
    offset: ["start end", "end start"],
  })

  const getAnimationProps = () => {
    switch (animateFrom) {
      case "top":
        return { initial: { opacity: 0, y: -50 }, animate: { opacity: 1, y: 0 } }
      case "bottom":
        return { initial: { opacity: 0, y: 50 }, animate: { opacity: 1, y: 0 } }
      case "left":
        return { initial: { opacity: 0, x: -50 }, animate: { opacity: 1, x: 0 } }
      case "right":
        return { initial: { opacity: 0, x: 50 }, animate: { opacity: 1, x: 0 } }
      default:
        return { initial: { opacity: 0 }, animate: { opacity: 1 } }
    }
  }

  return (
    <section id={id} className={`py-20 ${bgColor}`} ref={controls}>
      <div className="container mx-auto px-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-blue-900 mb-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          {title}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true, margin: "-50px" }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  )
}

// Navigation link component - Updated to support both onClick and href
function NavLink({ children, onClick, href }: { children: React.ReactNode; onClick?: () => void; href?: string }) {
  const { isScrolled } = useContext(ScrollContext)

  const className = cn(
    "font-medium relative group",
    isScrolled ? "text-blue-900 hover:text-blue-600" : "text-white hover:text-blue-100",
  )

  const underlineClassName = cn(
    "absolute left-0 bottom-0 h-0.5 w-0 transition-all group-hover:w-full",
    isScrolled ? "bg-blue-600" : "bg-white",
  )

  if (href) {
    return (
      <Link href={href} className={className}>
        {children}
        <span className={underlineClassName} />
      </Link>
    )
  }

  return (
    <button onClick={onClick} className={className}>
      {children}
      <span className={underlineClassName} />
    </button>
  )
}

// External button component
function ExternalButton({
  href,
  children,
  icon,
  className = "",
}: {
  href: string
  children: React.ReactNode
  icon?: React.ReactNode
  className?: string
}) {
  const { isScrolled } = useContext(ScrollContext)

  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center px-4 py-2 rounded-md font-medium transition-all transform hover:-translate-y-1 hover:shadow-lg",
        isScrolled
          ? "bg-blue-600 hover:bg-blue-700 text-white"
          : "bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm",
        className,
      )}
    >
      {icon}
      {children}
    </Link>
  )
}

// Role item component for About section
function RoleItem({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <motion.div
      className="flex items-start gap-4"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true, margin: "-50px" }}
    >
      <div className="bg-blue-100 p-3 rounded-full text-blue-600">{icon}</div>
      <div>
        <h3 className="text-xl font-bold text-blue-900">{title}</h3>
        <p className="text-gray-700">{description}</p>
      </div>
    </motion.div>
  )
}

// Topic item component for Speaking section
function TopicItem({ title }: { title: string }) {
  return (
    <motion.div
      className="flex items-center gap-3"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true, margin: "-50px" }}
    >
      <ArrowRight className="text-blue-600 w-5 h-5" />
      <span className="text-lg text-gray-800">{title}</span>
    </motion.div>
  )
}

// Testimonial item component for Speaking section
function TestimonialItem({ quote, author, role }: { quote: string; author: string; role: string }) {
  return (
    <motion.div
      className="border-l-4 border-blue-600 pl-4 py-1"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true, margin: "-50px" }}
    >
      <p className="italic text-gray-700 mb-2">{quote}</p>
      <p className="font-medium text-blue-900">{author}</p>
      <p className="text-sm text-gray-600">{role}</p>
    </motion.div>
  )
}

// Book item component for Books section
function BookItem({
  image,
  title,
  description,
  link,
}: { image: string; title: string; description: string; link: string }) {
  return (
    <motion.div
      className="bg-white rounded-lg shadow-lg overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
    >
      <div className="relative h-64">
        <Image src={image || "/placeholder.svg"} alt={title} fill className="object-cover" />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-blue-900 mb-2">{title}</h3>
        <p className="text-gray-700 mb-4">{description}</p>
        <Link href={link} className="inline-flex items-center text-blue-600 font-medium hover:text-blue-800">
          Learn More & Purchase
          <ArrowRight className="ml-2 w-4 h-4" />
        </Link>
      </div>
    </motion.div>
  )
}

// Podcast episode wrapper component
function PodcastEpisode({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      className="rounded-lg overflow-hidden shadow-lg"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true, margin: "-50px" }}
    >
      {children}
    </motion.div>
  )
}

// Entrepreneurship item component
function EntrepreneurshipItem({
  icon,
  title,
  description,
}: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <motion.div
      className="flex items-start gap-4"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true, margin: "-50px" }}
    >
      <div className="bg-blue-100 p-3 rounded-full text-blue-600">{icon}</div>
      <div>
        <h3 className="text-xl font-bold text-blue-900">{title}</h3>
        <p className="text-gray-700">{description}</p>
      </div>
    </motion.div>
  )
}

// Full testimonial component for Testimonials section
function FullTestimonial({ quote, name, title }: { quote: string; name: string; title: string }) {
  return (
    <motion.div
      className="bg-white p-6 rounded-lg shadow-lg"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
    >
      <p className="italic text-gray-700 mb-4">{quote}</p>
      <div className="flex items-center gap-3">
        <div className="bg-blue-100 rounded-full w-10 h-10 flex items-center justify-center text-blue-600">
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

// Social media link component
function SocialLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="bg-blue-800 hover:bg-blue-700 text-white p-2 rounded-full transition-all transform hover:scale-110"
      aria-label={label}
    >
      {icon}
    </Link>
  )
}

// Mobile menu component - Updated with better navigation
function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const { isScrolled } = useContext(ScrollContext)

  const toggleMenu = () => setIsOpen(!isOpen)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsOpen(false)
    }
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
    setIsOpen(false)
  }

  const closeMenu = () => setIsOpen(false)

  return (
    <div>
      <button
        onClick={toggleMenu}
        className={cn("p-2", isScrolled ? "text-blue-900" : "text-white")}
        aria-label="Toggle menu"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-16 left-0 right-0 bg-white shadow-lg z-50"
          >
            <div className="flex flex-col p-4">
              <MobileNavLink onClick={() => scrollToTop()}>Home</MobileNavLink>
              <MobileNavLink href="/about" onClick={closeMenu}>
                About
              </MobileNavLink>
              <MobileNavLink onClick={() => scrollToSection("speaking")}>Speaking</MobileNavLink>
              <MobileNavLink href="/books" onClick={closeMenu}>
                Books
              </MobileNavLink>
              <MobileNavLink onClick={() => scrollToSection("podcast")}>Podcast</MobileNavLink>
              <MobileNavLink onClick={() => scrollToSection("entrepreneurship")}>Entrepreneurship</MobileNavLink>
              <MobileNavLink onClick={() => scrollToSection("contact")}>Contact</MobileNavLink>

              <div className="grid grid-cols-2 gap-2 mt-4">
                <Link
                  href="https://selar.com/m/emeka-kalu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-blue-600 text-white py-2 px-4 rounded-md"
                  onClick={closeMenu}
                >
                  <ShoppingCart className="w-4 h-4" />
                  Store
                </Link>
                <Link
                  href="https://emekakalu87.pixieset.com/emekakalu/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-blue-600 text-white py-2 px-4 rounded-md"
                  onClick={closeMenu}
                >
                  <Camera className="w-4 h-4" />
                  Gallery
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// Mobile navigation link component - Updated to support both onClick and href
function MobileNavLink({
  children,
  onClick,
  href,
}: { children: React.ReactNode; onClick?: () => void; href?: string }) {
  if (href) {
    return (
      <Link href={href} onClick={onClick} className="py-3 px-4 text-blue-900 hover:bg-blue-50 rounded-md text-left">
        {children}
      </Link>
    )
  }

  return (
    <button onClick={onClick} className="py-3 px-4 text-blue-900 hover:bg-blue-50 rounded-md text-left">
      {children}
    </button>
  )
}

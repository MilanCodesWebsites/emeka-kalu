"use client"

import type React from "react"

import { useState, useRef } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { User, Mail, Phone, Calendar, Clock, MapPin, MessageSquare, ArrowLeft, Send, Briefcase } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

// FormSpark URL for booking form
const BOOKING_FORM_ENDPOINT = "https://submit-form.com/HZH8v8pih"

export default function BookingPage() {
  const [formStatus, setFormStatus] = useState<"idle" | "submitting">("idle")
  const formRef = useRef<HTMLFormElement>(null)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    setFormStatus("submitting")
    // Let the form submit naturally to the external service
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header with back button */}
      <header className="bg-white shadow-md py-4 px-6">
        <div className="container mx-auto flex items-center">
          <Link href="/" className="flex items-center text-blue-600 hover:text-blue-800 transition-colors">
            <ArrowLeft className="mr-2 h-5 w-5" />
            <span className="font-medium">Back to Home</span>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12">
        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Book Emeka Kalu</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Fill out the form below to request Emeka Kalu for your event, conference, or speaking engagement.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-xl p-8">
            <form
              ref={formRef}
              className="space-y-6"
              action={BOOKING_FORM_ENDPOINT}
              method="POST"
              onSubmit={handleSubmit}
            >
              <input
                type="hidden"
                name="_redirect"
                value={`${typeof window !== "undefined" ? window.location.origin : ""}/booking/confirmation`}
              />

              <input type="hidden" name="_subject" value="New Booking Request from Website" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="flex items-center text-sm font-medium text-gray-700">
                    <User className="w-4 h-4 mr-2 text-blue-600" />
                    Full Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Your Name"
                    className="border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                    required
                    disabled={formStatus === "submitting"}
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="flex items-center text-sm font-medium text-gray-700">
                    <Mail className="w-4 h-4 mr-2 text-blue-600" />
                    Email Address
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Your Email"
                    className="border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                    required
                    disabled={formStatus === "submitting"}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="phone" className="flex items-center text-sm font-medium text-gray-700">
                  <Phone className="w-4 h-4 mr-2 text-blue-600" />
                  Phone Number
                </label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="Your Phone Number"
                  className="border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                  required
                  disabled={formStatus === "submitting"}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="reason" className="flex items-center text-sm font-medium text-gray-700">
                  <Briefcase className="w-4 h-4 mr-2 text-blue-600" />
                  Reason for Booking
                </label>
                <Input
                  id="reason"
                  name="reason"
                  placeholder="Conference, Church Event, Corporate Training, etc."
                  className="border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                  required
                  disabled={formStatus === "submitting"}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="date" className="flex items-center text-sm font-medium text-gray-700">
                    <Calendar className="w-4 h-4 mr-2 text-blue-600" />
                    Date of Event
                  </label>
                  <Input
                    id="date"
                    name="date"
                    type="date"
                    className="border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                    required
                    disabled={formStatus === "submitting"}
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="duration" className="flex items-center text-sm font-medium text-gray-700">
                    <Clock className="w-4 h-4 mr-2 text-blue-600" />
                    Duration (Days)
                  </label>
                  <Input
                    id="duration"
                    name="duration"
                    type="number"
                    min="1"
                    placeholder="Number of Days"
                    className="border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                    required
                    disabled={formStatus === "submitting"}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="location" className="flex items-center text-sm font-medium text-gray-700">
                  <MapPin className="w-4 h-4 mr-2 text-blue-600" />
                  Location of Event
                </label>
                <Input
                  id="location"
                  name="location"
                  placeholder="City, Country or Virtual"
                  className="border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                  required
                  disabled={formStatus === "submitting"}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="flex items-center text-sm font-medium text-gray-700">
                  <MessageSquare className="w-4 h-4 mr-2 text-blue-600" />
                  Additional Information
                </label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Please provide any additional details about your event, expectations, audience size, etc."
                  rows={5}
                  className="border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                  disabled={formStatus === "submitting"}
                />
              </div>

              <Button
                type="submit"
                disabled={formStatus === "submitting"}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-all transform hover:scale-[1.02] flex items-center justify-center"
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
                    Processing...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5 mr-2" />
                    Submit Booking Request
                  </>
                )}
              </Button>
            </form>
          </div>

          <div className="mt-8 text-center text-gray-600">
            <p>
              After submitting your request, Emeka Kalu or a representative will contact you shortly to discuss details.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

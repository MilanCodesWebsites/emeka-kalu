"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { CheckCircle2, ArrowLeft, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ConfirmationPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col">
      {/* Header with back button */}
      <header className="bg-white shadow-md py-4 px-6">
        <div className="container mx-auto flex items-center">
          <Link href="/" className="flex items-center text-blue-600 hover:text-blue-800 transition-colors">
            <ArrowLeft className="mr-2 h-5 w-5" />
            <span className="font-medium">Back to Home</span>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12 flex-grow flex items-center justify-center">
        <motion.div
          className="max-w-2xl w-full"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="bg-white rounded-xl shadow-xl p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-green-100 p-4 rounded-full">
                <CheckCircle2 className="h-16 w-16 text-green-600" />
              </div>
            </div>

            <h1 className="text-3xl font-bold text-blue-900 mb-4">Booking Request Received!</h1>

            <p className="text-lg text-gray-600 mb-6">
              Thank you for your interest in booking Emeka Kalu. Your request has been successfully submitted.
            </p>

            <div className="bg-blue-50 p-6 rounded-lg mb-6">
              <div className="flex items-center justify-center mb-4">
                <Calendar className="h-6 w-6 text-blue-600 mr-2" />
                <h2 className="text-xl font-semibold text-blue-800">What happens next?</h2>
              </div>
              <p className="text-gray-700">
                Emeka Kalu or a representative will review your request and get back to you very soon to discuss the
                details of your event, availability, and next steps.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white">
                <Link href="/">Return to Homepage</Link>
              </Button>

              <Button asChild variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                <Link href="/contact">Contact Support</Link>
              </Button>
            </div>
          </div>

          <div className="mt-8 text-center text-gray-600">
            <p>
              If you have any urgent questions, please email{" "}
              <span className="font-medium">contact@emekakaluspeaks.com</span>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

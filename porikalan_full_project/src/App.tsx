import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { BookOpen, Users, Laptop } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">
            Porikalan Computer Institute
          </h1>
          <nav className="space-x-6">
            <a href="#courses" className="hover:text-blue-500">Courses</a>
            <a href="#about" className="hover:text-blue-500">About</a>
            <a href="#contact" className="hover:text-blue-500">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-20 text-center">
        <motion.h2
          className="text-4xl font-bold mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Learn Skills, Build Your Future
        </motion.h2>
        <p className="text-lg mb-6">
          Affordable and quality computer education for everyone.
        </p>
        <Button className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-xl shadow">
          Get Started
        </Button>
      </section>

      {/* Courses Section */}
      <section id="courses" className="max-w-7xl mx-auto px-4 py-20">
        <h3 className="text-3xl font-bold text-center mb-12">Our Courses</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Basic Computer", icon: Laptop },
            { title: "MS Office", icon: BookOpen },
            { title: "Tally & Accounting", icon: Users },
          ].map((course, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
            >
              <Card className="rounded-2xl shadow-lg hover:shadow-xl transition">
                <CardContent className="p-6 text-center">
                  <course.icon className="mx-auto h-12 w-12 text-blue-600 mb-4" />
                  <h4 className="text-xl font-semibold">{course.title}</h4>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-gray-100 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-6">About Us</h3>
          <p className="text-lg text-gray-700">
            Porikalan Computer Institute is dedicated to providing affordable,
            accessible, and practical computer education. Whether you are a
            student, professional, or beginner, our courses are designed to
            enhance your digital skills and career opportunities.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="max-w-7xl mx-auto px-4 py-20">
        <h3 className="text-3xl font-bold text-center mb-12">Contact Us</h3>
        <div className="text-center">
          <p>Email: info@porikalan.com</p>
          <p>Phone: +91 9876543210</p>
          <Button className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl shadow">
            Enroll Now
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-600 text-white text-center py-6 mt-20">
        <p>© 2025 Porikalan Computer Institute. All rights reserved.</p>
      </footer>
    </div>
  );
}

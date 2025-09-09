// src/components/TestimonialCarousel.tsx
"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";

interface Testimonial {
  name: string;
  role: string;
  company: string;
  avatar?: { asset: { url: string } };
  content: string;
  rating: number;
}

interface TestimonialCarouselProps {
  testimonials?: Testimonial[] | null;
}

export default function TestimonialCarousel({
  testimonials,
}: TestimonialCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!testimonials || testimonials.length === 0) return;
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials]);

  // Safety Check #1: If the array is missing or empty, render nothing.
  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  const currentTestimonial = testimonials[currentIndex];

  // Safety Check #2: If the specific item in the array is invalid, render nothing.
  if (!currentTestimonial) {
    return null;
  }

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        key={currentIndex}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="border-none shadow-lg">
          <CardContent className="p-8 text-center">
            <div className="flex justify-center mb-4">
              {[...Array(currentTestimonial.rating || 5)].map((_, i) => (
                <Star
                  key={i}
                  className="h-5 w-5 fill-yellow-400 text-yellow-400"
                />
              ))}
            </div>
            <blockquote className="text-lg text-gray-700 mb-6 italic">
              "{currentTestimonial.content}"
            </blockquote>
            <div className="flex items-center justify-center space-x-4">
              <Avatar className="h-12 w-12">
                <AvatarImage
                  src={
                    currentTestimonial.avatar?.asset?.url || "/placeholder.svg"
                  }
                />
                <AvatarFallback>
                  {currentTestimonial.name
                    ?.split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="text-left">
                <p className="font-semibold text-gray-900">
                  {currentTestimonial.name}
                </p>
                <p className="text-sm text-gray-600">
                  {currentTestimonial.role} at {currentTestimonial.company}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
      <div className="flex justify-center mt-8 space-x-2">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-2 w-2 rounded-full transition-colors ${
              index === currentIndex ? "bg-teal-600" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

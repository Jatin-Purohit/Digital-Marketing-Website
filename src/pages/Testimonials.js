"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
  Play,
  MessageCircle,
  Filter,
} from "lucide-react";
import Card from "../components/UI/Card";
import Button from "../components/UI/Button";

const Testimonials = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

  const categories = [
    "All",
    "SEO",
    "Social Media",
    "PPC",
    "Web Development",
    "Branding",
  ];

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      company: "TechStart Inc.",
      position: "CEO",
      image: "/placeholder.svg?height=80&width=80",
      rating: 5,
      category: "SEO",
      text: "DigitalPro transformed our online presence completely. Our website traffic increased by 400% in just 6 months, and we're now ranking #1 for our target keywords. Their SEO expertise is unmatched!",
      results: [
        "400% increase in organic traffic",
        "#1 rankings for target keywords",
        "300% increase in leads",
      ],
      date: "January 2024",
      project: "Complete SEO Overhaul",
    },
    {
      id: 2,
      name: "Michael Chen",
      company: "E-commerce Plus",
      position: "Marketing Director",
      image: "/placeholder.svg?height=80&width=80",
      rating: 5,
      category: "PPC",
      text: "The ROI from their PPC campaigns exceeded our expectations. We saw a 250% increase in conversions while reducing our cost per acquisition by 40%. Highly recommend their services!",
      results: [
        "250% increase in conversions",
        "40% reduction in CPA",
        "500% ROI improvement",
      ],
      date: "December 2023",
      project: "PPC Campaign Optimization",
    },
    {
      id: 3,
      name: "Emily Davis",
      company: "Local Business Co.",
      position: "Owner",
      image: "/placeholder.svg?height=80&width=80",
      rating: 5,
      category: "Social Media",
      text: "Professional, reliable, and results-driven. They helped us dominate our local market through strategic social media marketing. Our customer engagement increased by 600%!",
      results: [
        "600% increase in engagement",
        "10K+ new followers",
        "50% increase in foot traffic",
      ],
      date: "November 2023",
      project: "Social Media Marketing Campaign",
    },
    {
      id: 4,
      name: "David Wilson",
      company: "Healthcare Solutions",
      position: "CMO",
      image: "/placeholder.svg?height=80&width=80",
      rating: 5,
      category: "Web Development",
      text: "Our new website is not only beautiful but also highly functional. The user experience is exceptional, and our conversion rate improved by 180%. The team's attention to detail is remarkable.",
      results: [
        "180% increase in conversions",
        "50% faster load times",
        "95% user satisfaction score",
      ],
      date: "October 2023",
      project: "Website Redesign & Development",
    },
    {
      id: 5,
      name: "Lisa Rodriguez",
      company: "Fashion Boutique",
      position: "Founder",
      image: "/placeholder.svg?height=80&width=80",
      rating: 5,
      category: "Branding",
      text: "The branding package they created for us was beyond our expectations. Our brand recognition increased significantly, and customers now easily identify our products in the market.",
      results: [
        "200% increase in brand recognition",
        "150% increase in sales",
        "90% customer recall rate",
      ],
      date: "September 2023",
      project: "Complete Brand Identity",
    },
    {
      id: 6,
      name: "Alex Thompson",
      company: "SaaS Startup",
      position: "Co-founder",
      image: "/placeholder.svg?height=80&width=80",
      rating: 5,
      category: "SEO",
      text: "As a startup, we needed to establish our online presence quickly. DigitalPro's SEO strategies helped us rank for competitive keywords within 3 months. Incredible results!",
      results: [
        "Top 3 rankings in 3 months",
        "300% increase in organic leads",
        "150% increase in demo requests",
      ],
      date: "August 2023",
      project: "Startup SEO Strategy",
    },
    {
      id: 7,
      name: "Jessica Kim",
      company: "Restaurant Chain",
      position: "Marketing Manager",
      image: "/placeholder.svg?height=80&width=80",
      rating: 5,
      category: "Social Media",
      text: "Their social media campaigns brought our restaurants to life online. We saw a 400% increase in online orders and our social media following grew by 1000%. Amazing work!",
      results: [
        "400% increase in online orders",
        "1000% follower growth",
        "80% increase in reservations",
      ],
      date: "July 2023",
      project: "Multi-Location Social Media Campaign",
    },
    {
      id: 8,
      name: "Robert Brown",
      company: "Manufacturing Corp",
      position: "VP Marketing",
      image: "/placeholder.svg?height=80&width=80",
      rating: 5,
      category: "PPC",
      text: "B2B marketing can be challenging, but DigitalPro made it look easy. Our lead quality improved dramatically, and we're now closing 60% more deals from our digital campaigns.",
      results: [
        "60% increase in deal closure",
        "200% improvement in lead quality",
        "45% reduction in sales cycle",
      ],
      date: "June 2023",
      project: "B2B PPC & Lead Generation",
    },
  ];

  const videoTestimonials = [
    {
      id: 1,
      name: "John Martinez",
      company: "Tech Innovations",
      thumbnail: "/placeholder.svg?height=300&width=400",
      duration: "2:15",
      category: "Web Development",
    },
    {
      id: 2,
      name: "Amanda Foster",
      company: "Retail Empire",
      thumbnail: "/placeholder.svg?height=300&width=400",
      duration: "1:45",
      category: "SEO",
    },
    {
      id: 3,
      name: "Carlos Rodriguez",
      company: "Service Pro",
      thumbnail: "/placeholder.svg?height=300&width=400",
      duration: "3:20",
      category: "PPC",
    },
  ];

  const filteredTestimonials = testimonials.filter((testimonial) => {
    return (
      selectedCategory === "All" || testimonial.category === selectedCategory
    );
  });

  const handleWhatsApp = () => {
    const phoneNumber = "1234567890";
    const message =
      "Hi! I saw your client testimonials and I'm interested in similar results for my business. Can we discuss?";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");
  };

  const nextVideo = () => {
    setCurrentVideoIndex((prev) => (prev + 1) % videoTestimonials.length);
  };

  const prevVideo = () => {
    setCurrentVideoIndex(
      (prev) => (prev - 1 + videoTestimonials.length) % videoTestimonials.length
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-16 lg:pt-20"
    >
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-violet-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Client Success Stories
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-xl md:text-2xl max-w-3xl mx-auto"
          >
            Discover how we've helped businesses achieve remarkable growth and
            success
          </motion.p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "500+", label: "Happy Clients" },
              { number: "4.9/5", label: "Average Rating" },
              { number: "300%", label: "Average ROI Increase" },
              { number: "98%", label: "Client Retention Rate" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="text-3xl font-bold text-violet-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center mb-8">
            <Filter className="text-gray-400 w-5 h-5 mr-3" />
            <span className="text-gray-600 mr-4">Filter by service:</span>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full transition-colors duration-300 ${
                    selectedCategory === category
                      ? "bg-violet-600 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-violet-100 hover:text-violet-600"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTestimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="testimonial-card p-8 h-full">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 text-yellow-400 fill-current"
                      />
                    ))}
                  </div>

                  <Quote className="w-8 h-8 text-violet-200 mb-4" />

                  <p className="text-gray-600 mb-6 italic leading-relaxed">
                    "{testimonial.text}"
                  </p>

                  <div className="mb-6">
                    <h4 className="font-semibold text-sm mb-2">Key Results:</h4>
                    <ul className="space-y-1">
                      {testimonial.results.map((result, resultIndex) => (
                        <li
                          key={resultIndex}
                          className="flex items-center text-sm text-green-600"
                        >
                          <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <img
                        src={testimonial.image || "/placeholder.svg"}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full mr-4"
                      />
                      <div>
                        <div className="font-semibold">{testimonial.name}</div>
                        <div className="text-sm text-gray-500">
                          {testimonial.position}
                        </div>
                        <div className="text-sm text-violet-600">
                          {testimonial.company}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-500">
                        {testimonial.date}
                      </div>
                      <div className="text-xs text-violet-600">
                        {testimonial.category}
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Video Testimonials</h2>
            <p className="text-xl text-gray-600">
              Hear directly from our satisfied clients
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <Card className="overflow-hidden">
                <div className="relative">
                  <img
                    src={
                      videoTestimonials[currentVideoIndex].thumbnail ||
                      "/placeholder.svg"
                    }
                    alt={videoTestimonials[currentVideoIndex].name}
                    className="w-full h-64 md:h-96 object-cover"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <button className="bg-white/90 hover:bg-white text-violet-600 p-4 rounded-full transition-colors duration-300">
                      <Play className="w-8 h-8 ml-1" />
                    </button>
                  </div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="font-semibold">
                      {videoTestimonials[currentVideoIndex].name}
                    </div>
                    <div className="text-sm opacity-90">
                      {videoTestimonials[currentVideoIndex].company}
                    </div>
                  </div>
                  <div className="absolute bottom-4 right-4 bg-black/50 text-white px-2 py-1 rounded text-sm">
                    {videoTestimonials[currentVideoIndex].duration}
                  </div>
                </div>
              </Card>

              {/* Navigation */}
              <button
                onClick={prevVideo}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg transition-colors duration-300"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextVideo}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg transition-colors duration-300"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Video Thumbnails */}
            <div className="flex justify-center space-x-4 mt-8">
              {videoTestimonials.map((video, index) => (
                <button
                  key={video.id}
                  onClick={() => setCurrentVideoIndex(index)}
                  className={`relative overflow-hidden rounded-lg transition-all duration-300 ${
                    index === currentVideoIndex
                      ? "ring-4 ring-violet-600"
                      : "opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={video.thumbnail || "/placeholder.svg"}
                    alt={video.name}
                    className="w-20 h-16 object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-violet-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">
              Ready to Join Our Success Stories?
            </h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Let us help you achieve similar results for your business. Start
              your success story today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={handleWhatsApp} variant="secondary" size="lg">
                <MessageCircle className="mr-2 w-5 h-5" />
                Start Your Success Story
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-violet-600 bg-transparent"
              >
                View Our Work
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Testimonials;

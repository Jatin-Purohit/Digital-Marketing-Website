"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Play,
  Star,
  Users,
  Award,
  TrendingUp,
  CheckCircle,
  Zap,
  Target,
  Globe,
  MessageCircle,
  Search,
  BarChart3,
  Smartphone,
  PenTool,
} from "lucide-react";
import Button from "../components/UI/Button";
import Card from "../components/UI/Card";

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      title: "Transform Your Digital Presence",
      subtitle:
        "We create powerful digital marketing strategies that drive results and grow your business exponentially with cutting-edge technology.",
      cta: "Start Your Journey",
      highlight: "Transform",
    },
    {
      title: "Data-Driven Marketing Solutions",
      subtitle:
        "Leverage advanced analytics and AI-powered insights to maximize your ROI and reach your target audience effectively.",
      cta: "Discover Solutions",
      highlight: "Data-Driven",
    },
    {
      title: "Scale Your Business Online",
      subtitle:
        "From startups to enterprises, we help businesses of all sizes achieve their digital marketing goals with proven strategies.",
      cta: "Scale Now",
      highlight: "Scale",
    },
  ];

  const services = [
    {
      icon: <Search className="w-8 h-8" />,
      title: "SEO Optimization",
      description:
        "Boost your search rankings and drive organic traffic with our proven SEO strategies and advanced techniques.",
      features: [
        "Keyword Research",
        "On-Page SEO",
        "Link Building",
        "Technical SEO",
      ],
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Social Media Marketing",
      description:
        "Build your brand presence and engage with your audience across all social platforms with compelling content.",
      features: [
        "Content Creation",
        "Community Management",
        "Paid Advertising",
        "Analytics",
      ],
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "PPC Advertising",
      description:
        "Maximize your ad spend with targeted campaigns that deliver measurable results and high conversion rates.",
      features: [
        "Google Ads",
        "Facebook Ads",
        "Campaign Optimization",
        "ROI Tracking",
      ],
    },
    {
      icon: <PenTool className="w-8 h-8" />,
      title: "Content Marketing",
      description:
        "Create compelling content that resonates with your audience and drives conversions through storytelling.",
      features: [
        "Blog Writing",
        "Video Content",
        "Infographics",
        "Email Marketing",
      ],
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Web Development",
      description:
        "Build fast, responsive websites that convert visitors into customers with modern design principles.",
      features: [
        "Responsive Design",
        "E-commerce",
        "CMS Integration",
        "Performance Optimization",
      ],
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Analytics & Reporting",
      description:
        "Track your success with detailed analytics and comprehensive reporting for data-driven decisions.",
      features: [
        "Google Analytics",
        "Custom Dashboards",
        "Performance Reports",
        "Data Insights",
      ],
    },
  ];

  const stats = [
    { icon: Users, number: "500+", label: "Happy Clients" },
    { icon: Award, number: "1000+", label: "Projects Completed" },
    { icon: TrendingUp, number: "300%", label: "Average ROI Increase" },
    { icon: Star, number: "4.9/5", label: "Client Satisfaction" },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      company: "TechStart Inc.",
      position: "CEO",
      image: "/placeholder.svg?height=80&width=80",
      rating: 5,
      text: "DigitalPro transformed our online presence completely. Our website traffic increased by 400% in just 6 months! Their team is incredibly professional and results-driven.",
    },
    {
      name: "Michael Chen",
      company: "E-commerce Plus",
      position: "Marketing Director",
      image: "/placeholder.svg?height=80&width=80",
      rating: 5,
      text: "The ROI from their PPC campaigns exceeded our expectations. We saw a 250% increase in conversions while reducing costs. Highly recommend their services!",
    },
    {
      name: "Emily Davis",
      company: "Local Business Co.",
      position: "Owner",
      image: "/placeholder.svg?height=80&width=80",
      rating: 5,
      text: "Professional, reliable, and results-driven. They helped us dominate our local market through strategic digital marketing. Amazing team to work with!",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const handleWhatsApp = () => {
    const phoneNumber = "1234567890";
    const message = "Hi! I'm interested in your digital marketing services.";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20  text-white"
    >
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-black/30  ">
        <div className="container mx-auto px-4 text-center relative z-10 ">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 1 }}
              className="max-w-6xl mx-auto "
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="mb-6 "
              >
                <span className="inline-block px-6 py-2 bg-white text-black rounded-full text-sm font-semibold mb-4">
                  🚀 #1 Digital Marketing Agency
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
              >
                <span className="text-white">
                  {
                    heroSlides[currentSlide].title.split(
                      heroSlides[currentSlide].highlight
                    )[0]
                  }
                </span>
                <span className="text-white">
                  {heroSlides[currentSlide].highlight}
                </span>
                <span className="text-white">
                  {
                    heroSlides[currentSlide].title.split(
                      heroSlides[currentSlide].highlight
                    )[1]
                  }
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-xl md:text-2xl text-gray-300 mb-10 max-w-4xl mx-auto leading-relaxed"
              >
                {heroSlides[currentSlide].subtitle}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="flex flex-col sm:flex-row gap-6 justify-center items-center"
              >
                <Button
                  onClick={handleWhatsApp}
                  size="lg"
                  className="group hover:bg-white hover:text-black  rounded-3xl"
                >
                  <MessageCircle className="mr-2 w-5 h-5" />
                  {heroSlides[currentSlide].cta}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  className="group hover:bg-white hover:text-black bg-[#dc2751] border-none rounded-3xl"
                >
                  <Play className="mr-2 w-5 h-5" />
                  Watch Demo
                </Button>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Slide Indicators */}
          <div className="absolute top-[120%] left-1/2 transform -translate-x-1/2 flex space-x-3">
            {heroSlides.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-500 ${
                  index === currentSlide ? "bg-white w-8" : "bg-gray-600"
                }`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center group"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 bg-black text-white rounded-lg mb-4 shadow-lg group-hover:bg-yellow transition-all duration-300">
                  <stat.icon className="w-10 h-10" />
                </div>
                <motion.div
                  className="text-4xl font-bold text-black mb-2"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.1 + 0.3,
                    duration: 0.5,
                    type: "spring",
                  }}
                >
                  {stat.number}
                </motion.div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 ">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block px-6 py-2 bg-white text-black rounded-full text-sm font-semibold mb-4"
            >
              Our Services
            </motion.span>
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
              What We <span className="text-white">Offer</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              We offer comprehensive digital marketing solutions to help your
              business thrive in the digital landscape with cutting-edge
              strategies.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                whileHover={{ y: -10 }}
                className="group cursor-pointer rounded-lg "
                onClick={() => (window.location.href = "/services")}
              >
                <Card className="p-8 h-full relative overflow-hidden group-hover:bg-[#dc2751] border-none rounded-3xl">
                  <motion.div
                    className="inline-flex items-center justify-center w-16 h-16 bg-[#dc2751] group-hover:bg-white  group-hover:text-black  text-white rounded-lg mb-6 shadow-lg group-hover:bg-yellow transition-all duration-300 border-none rounded-3xl"
                    whileHover={{ scale: 1.1 }}
                  >
                    {service.icon}
                  </motion.div>

                  <h3 className="text-2xl font-bold mb-4 text-black group-hover:text-white transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 group-hover:text-gray-100 mb-6 leading-relaxed transition-colors duration-300">
                    {service.description}
                  </p>

                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <motion.li
                        key={featureIndex}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          delay: index * 0.1 + featureIndex * 0.05,
                        }}
                        className="flex items-center text-gray-600 group-hover:text-gray-100 transition-colors duration-300"
                      >
                        <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                        {feature}
                      </motion.li>
                    ))}
                  </ul>

                  <motion.div
                    className="flex items-center text-black group-hover:text-white font-semibold transition-all duration-300"
                    whileHover={{ x: 5 }}
                  >
                    Learn More <ArrowRight className="ml-2 w-5 h-5" />
                  </motion.div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block px-6 py-2 bg-black text-white rounded-full text-sm font-semibold mb-4"
            >
              Testimonials
            </motion.span>
            <h2 className="text-5xl md:text-6xl font-bold text-black mb-6">
              What Our <span className="text-black">Clients Say</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Don't just take our word for it - hear from our satisfied clients
              who have achieved remarkable results
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                whileHover={{ y: -10 }}
              >
                <Card className="p-8 h-full relative">
                  <div className="absolute top-6 right-6 text-6xl text-gray-200 font-serif">
                    "
                  </div>

                  <div className="flex items-center mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2 + i * 0.1 }}
                      >
                        <Star className="w-5 h-5 text-yellow-400 fill-current" />
                      </motion.div>
                    ))}
                  </div>

                  <p className="text-gray-600 mb-8 leading-relaxed italic text-lg">
                    {testimonial.text}
                  </p>

                  <div className="flex items-center">
                    <motion.img
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full mr-4 border-4 border-white shadow-lg"
                      whileHover={{ scale: 1.1 }}
                    />
                    <div>
                      <div className="font-bold text-black text-lg">
                        {testimonial.name}
                      </div>
                      <div className="text-yellow font-semibold">
                        {testimonial.position}
                      </div>
                      <div className="text-gray-500">{testimonial.company}</div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32  relative overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <motion.h2
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-5xl md:text-6xl font-bold text-white mb-6"
            >
              Ready to <span className="text-white">Transform</span> Your
              Business?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-xl text-gray-300 mb-10 leading-relaxed"
            >
              Let's discuss how we can help you achieve your digital marketing
              goals and drive exceptional results for your business.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-6 justify-center"
            >
              <Button
                onClick={handleWhatsApp}
                variant="primary"
                size="lg"
                className="group hover:bg-white hover:text-black  rounded-3xl"
              >
                <MessageCircle className="mr-2 w-5 h-5" />
                Start Your Journey
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                variant="secondary"
                size="lg"
                className="group hover:bg-white hover:text-black bg-[#dc2751] border-none rounded-3xl"
              >
                <Play className="mr-2 w-5 h-5" />
                Watch Our Story
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Home;

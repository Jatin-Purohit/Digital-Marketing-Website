"use client";

import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Check,
  Star,
  Award,
  MessageCircle,
  Phone,
} from "lucide-react";
import Button from "../components/UI/Button";
import Card from "../components/UI/Card";

const ServiceDetail = () => {
  const { id } = useParams();
  const [service, setService] = useState(null);

  const services = {
    1: {
      id: 1,
      title: "SEO Optimization",
      category: "Digital Marketing",
      description:
        "Boost your search rankings and drive organic traffic with our proven SEO strategies.",
      longDescription:
        "Our comprehensive SEO optimization service helps your business rank higher in search engine results, driving more organic traffic and qualified leads to your website. We use white-hat techniques and stay up-to-date with the latest algorithm changes to ensure sustainable results.",
      image: "/placeholder.svg?height=400&width=800",
      features: [
        "Comprehensive keyword research and analysis",
        "On-page SEO optimization",
        "Technical SEO audit and fixes",
        "High-quality link building",
        "Content optimization",
        "Local SEO (if applicable)",
        "Monthly performance reports",
        "Competitor analysis",
      ],
      benefits: [
        "Increased organic traffic",
        "Higher search engine rankings",
        "Better user experience",
        "Improved website authority",
        "Long-term sustainable results",
        "Higher conversion rates",
      ],
      price: "Starting at $999/month",
      duration: "3-6 months for initial results",
      process: [
        "Initial SEO audit and analysis",
        "Keyword research and strategy development",
        "On-page optimization implementation",
        "Technical SEO improvements",
        "Content creation and optimization",
        "Link building campaign",
        "Monitoring and reporting",
      ],
      testimonials: [
        {
          name: "John Smith",
          company: "TechCorp",
          text: "Our organic traffic increased by 300% in just 4 months!",
          rating: 5,
        },
        {
          name: "Sarah Johnson",
          company: "LocalBiz",
          text: "Finally ranking on page 1 for our target keywords.",
          rating: 5,
        },
      ],
    },
    2: {
      id: 2,
      title: "Social Media Marketing",
      category: "Digital Marketing",
      description:
        "Build your brand presence and engage with your audience across all social platforms.",
      longDescription:
        "Our social media marketing service helps you build a strong online presence, engage with your target audience, and drive meaningful results across all major social platforms including Facebook, Instagram, Twitter, LinkedIn, and TikTok.",
      image: "/placeholder.svg?height=400&width=800",
      features: [
        "Social media strategy development",
        "Content creation and curation",
        "Community management",
        "Paid social advertising",
        "Influencer partnerships",
        "Social media analytics",
        "Brand reputation management",
        "Cross-platform optimization",
      ],
      benefits: [
        "Increased brand awareness",
        "Better customer engagement",
        "Higher website traffic",
        "Improved customer loyalty",
        "Enhanced brand reputation",
        "More qualified leads",
      ],
      price: "Starting at $799/month",
      duration: "Ongoing service",
      process: [
        "Social media audit",
        "Strategy development",
        "Content calendar creation",
        "Daily posting and engagement",
        "Community management",
        "Performance monitoring",
        "Monthly reporting and optimization",
      ],
      testimonials: [
        {
          name: "Emily Davis",
          company: "Fashion Brand",
          text: "Our Instagram followers grew by 500% and sales increased significantly!",
          rating: 5,
        },
      ],
    },
    // Add more services as needed
  };

  useEffect(() => {
    const serviceData = services[id] || services[1];
    setService(serviceData);
  }, [id]);

  const handleWhatsApp = () => {
    const phoneNumber = "1234567890";
    const message = `Hi! I'm interested in your ${service?.title} service. Can you provide more details and a custom quote?`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");
  };

  const handleCall = () => {
    window.location.href = "tel:+1234567890";
  };

  if (!service) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-16 lg:pt-20"
    >
      {/* Breadcrumb */}
      <section className="py-8 bg-gray-50">
        <div className="container mx-auto px-4">
          <Link
            to="/services"
            className="inline-flex items-center text-violet-600 hover:text-violet-700 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Services
          </Link>
          <nav className="text-sm text-gray-600">
            <Link to="/" className="hover:text-violet-600">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link to="/services" className="hover:text-violet-600">
              Services
            </Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">{service.title}</span>
          </nav>
        </div>
      </section>

      {/* Hero Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-block bg-violet-100 text-violet-600 px-3 py-1 rounded-full text-sm font-semibold mb-4">
                {service.category}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                {service.title}
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                {service.longDescription}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button onClick={handleWhatsApp} size="lg">
                  <MessageCircle className="mr-2 w-5 h-5" />
                  Get Quote via WhatsApp
                </Button>
                <Button variant="outline" onClick={handleCall} size="lg">
                  <Phone className="mr-2 w-5 h-5" />
                  Call Now
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <div className="text-2xl font-bold text-violet-600">
                    {service.price}
                  </div>
                  <div className="text-gray-600">Investment</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-violet-600">
                    {service.duration}
                  </div>
                  <div className="text-gray-600">Timeline</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <img
                src={service.image || "/placeholder.svg"}
                alt={service.title}
                className="w-full rounded-lg shadow-lg"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features & Benefits */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Features */}
            <Card className="p-8">
              <h2 className="text-2xl font-bold mb-6">What's Included</h2>
              <ul className="space-y-4">
                {service.features.map((feature, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start"
                  >
                    <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>{feature}</span>
                  </motion.li>
                ))}
              </ul>
            </Card>

            {/* Benefits */}
            <Card className="p-8">
              <h2 className="text-2xl font-bold mb-6">Key Benefits</h2>
              <ul className="space-y-4">
                {service.benefits.map((benefit, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start"
                  >
                    <Award className="w-5 h-5 text-violet-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>{benefit}</span>
                  </motion.li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Our Process</h2>
            <p className="text-xl text-gray-600">
              How we deliver results for your business
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {service.process.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-violet-600 text-white rounded-full text-xl font-bold mb-4">
                  {index + 1}
                </div>
                <h3 className="text-lg font-semibold mb-2">{step}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Client Success Stories</h2>
            <p className="text-xl text-gray-600">
              See what our clients say about this service
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {service.testimonials.map((testimonial, index) => (
              <Card key={index} className="p-8">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">
                  "{testimonial.text}"
                </p>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">
                    {testimonial.company}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-violet-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-xl mb-8">
              Let's discuss how {service.title} can help grow your business
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={handleWhatsApp} variant="secondary" size="lg">
                <MessageCircle className="mr-2 w-5 h-5" />
                WhatsApp Us
              </Button>
              <Link to="/contact">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white text-white hover:bg-white hover:text-violet-600 bg-transparent"
                >
                  Get Detailed Quote
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default ServiceDetail;

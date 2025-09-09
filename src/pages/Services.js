"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Search, Filter, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import Card from "../components/UI/Card";
import Button from "../components/UI/Button";

const Services = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const services = [
    {
      id: 1,
      title: "SEO Optimization",
      category: "Digital Marketing",
      description:
        "Boost your search rankings and drive organic traffic with our proven SEO strategies.",
      image: "/images/Services/1.png?height=300&width=400",
      features: [
        "Keyword Research",
        "On-Page SEO",
        "Link Building",
        "Technical SEO",
      ],
      price: "Starting at $999/month",
      duration: "3-6 months",
    },
    {
      id: 2,
      title: "Social Media Marketing",
      category: "Digital Marketing",
      description:
        "Build your brand presence and engage with your audience across all social platforms.",
      image: "/images/Services/2.png?height=300&width=400",
      features: [
        "Content Creation",
        "Community Management",
        "Paid Advertising",
        "Analytics",
      ],
      price: "Starting at $799/month",
      duration: "Ongoing",
    },
    {
      id: 3,
      title: "PPC Advertising",
      category: "Advertising",
      description:
        "Maximize your ad spend with targeted campaigns that deliver measurable results.",
      image: "/images/Services/3.png?height=300&width=400",
      features: [
        "Google Ads",
        "Facebook Ads",
        "Campaign Optimization",
        "ROI Tracking",
      ],
      price: "Starting at $1,299/month",
      duration: "1-3 months",
    },
    {
      id: 4,
      title: "Content Marketing",
      category: "Content",
      description:
        "Create compelling content that resonates with your audience and drives conversions.",
      image: "/images/Services/4.png?height=300&width=400",
      features: [
        "Blog Writing",
        "Video Content",
        "Infographics",
        "Email Marketing",
      ],
      price: "Starting at $699/month",
      duration: "Ongoing",
    },
    {
      id: 5,
      title: "Web Development",
      category: "Development",
      description:
        "Build fast, responsive websites that convert visitors into customers.",
      image: "/images/Services/5.png?height=300&width=400",
      features: [
        "Responsive Design",
        "E-commerce",
        "CMS Integration",
        "Performance Optimization",
      ],
      price: "Starting at $2,999",
      duration: "4-8 weeks",
    },
    {
      id: 6,
      title: "Analytics & Reporting",
      category: "Analytics",
      description:
        "Track your success with detailed analytics and comprehensive reporting.",
      image: "/images/Services/6.png?height=300&width=400",
      features: [
        "Google Analytics",
        "Custom Dashboards",
        "Performance Reports",
        "Data Insights",
      ],
      price: "Starting at $499/month",
      duration: "Ongoing",
    },
  ];

  const categories = [
    "All",
    "Digital Marketing",
    "Advertising",
    "Content",
    "Development",
    "Analytics",
  ];

  const filteredServices = services.filter((service) => {
    const matchesSearch =
      service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || service.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleWhatsApp = (serviceName) => {
    const phoneNumber = "1234567890";
    const message = `Hi! I'm interested in your ${serviceName} service. Can you provide more details?`;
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
      className="pt-20  text-white relative "
    >
      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold mb-6 text-white"
          >
            Our Services
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-xl md:text-2xl max-w-3xl mx-auto text-gray-300"
          >
            Comprehensive digital marketing solutions tailored to your business
            needs
          </motion.p>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-12 bg-white/50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md ">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search services..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-white bg-gray-100 rounded-3xl focus:ring-2 focus:ring-yellow focus:border-transparent text-black"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="text-gray-200 w-5 h-5 " />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-3 border border-gray-300   rounded-xl focus:ring-2 focus:ring-yellow focus:border-transparent text-black  "
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 ">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service, index) => (
              <Card
                key={service.id}
                className="overflow-hidden group  border-none rounded-3xl"
              >
                <div className="relative overflow-hidden ">
                  <img
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500 "
                  />
                  <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="text-sm font-semibold">
                      {service.category}
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-black  transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-600  mb-4 transition-colors duration-300">
                    {service.description}
                  </p>

                  <div className="mb-4">
                    <h4 className="font-semibold mb-2 text-black  transition-colors duration-300">
                      Features:
                    </h4>
                    <ul className="space-y-1">
                      {service.features.map((feature, featureIndex) => (
                        <li
                          key={featureIndex}
                          className="flex items-center text-sm text-gray-600  transition-colors duration-300"
                        >
                          <div className="w-2 h-2 bg-yellow rounded-full mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex justify-between items-center mb-4 text-sm text-gray-500 group-hover:text-gray-400 transition-colors duration-300">
                    <span>{service.price}</span>
                    <span>{service.duration}</span>
                  </div>

                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      className="flex-1 text-black bg-black/30 hover:bg-white hover:text-black  rounded-3xl "
                      onClick={() => handleWhatsApp(service.title)}
                    >
                      <MessageCircle className="mr-2 w-4 h-4" />
                      Get Quote
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      className="flex-1 hover:bg-white hover:text-black bg-[#dc2751] border-none rounded-3xl"
                    >
                      Learn More
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {filteredServices.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">
                No services found matching your criteria.
              </p>
            </div>
          )}
        </div>
      </section>
    </motion.div>
  );
};

export default Services;

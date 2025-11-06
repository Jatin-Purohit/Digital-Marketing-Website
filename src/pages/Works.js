"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Eye, Filter, Search, MessageCircle } from "lucide-react";
import Card from "../components/UI/Card";
import Button from "../components/UI/Button";

const Works = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const categories = [
    "All",
    "Web Development",
    "SEO",
    "Social Media",
    "PPC",
    "Branding",
    "E-commerce",
  ];

  const projects = [
    {
      id: 1,
      title: "E-commerce Platform Redesign",
      category: "Web Development",
      client: "Fashion Retailer",
      image: "/placeholder.svg?height=300&width=400",
      description:
        "Complete redesign and development of an e-commerce platform resulting in 150% increase in conversions.",
      results: [
        "150% increase in conversions",
        "40% faster page load times",
        "60% increase in mobile traffic",
      ],
      year: "2024",
      link: "https://example.com",
    },
    {
      id: 2,
      title: "Local SEO Campaign",
      category: "SEO",
      client: "Restaurant Chain",
      image: "/placeholder.svg?height=300&width=400",
      description:
        "Comprehensive local SEO strategy that dominated local search results across 15 locations.",
      results: [
        "300% increase in local searches",
        "Top 3 rankings for target keywords",
        "50% increase in foot traffic",
      ],
      year: "2024",
      link: "https://example.com",
    },
    {
      id: 3,
      title: "Social Media Campaign",
      category: "Social Media",
      client: "Tech Startup",
      image: "/placeholder.svg?height=300&width=400",
      description:
        "Built a strong social media presence from scratch, growing followers and engagement significantly.",
      results: [
        "10K+ followers in 6 months",
        "500% increase in engagement",
        "Generated 200+ qualified leads",
      ],
      year: "2024",
      link: "https://example.com",
    },
    {
      id: 4,
      title: "PPC Campaign Optimization",
      category: "PPC",
      client: "SaaS Company",
      image: "/placeholder.svg?height=300&width=400",
      description:
        "Optimized Google Ads campaigns resulting in significant cost reduction and lead increase.",
      results: [
        "60% reduction in cost per lead",
        "200% increase in qualified leads",
        "400% ROI improvement",
      ],
      year: "2024",
      link: "https://example.com",
    },
    {
      id: 5,
      title: "Brand Identity & Website",
      category: "Branding",
      client: "Healthcare Clinic",
      image: "/placeholder.svg?height=300&width=400",
      description:
        "Complete brand identity design and website development for a modern healthcare clinic.",
      results: [
        "New professional brand identity",
        "Mobile-responsive website",
        "30% increase in appointments",
      ],
      year: "2024",
      link: "https://example.com",
    },
    {
      id: 6,
      title: "Multi-Channel Marketing",
      category: "E-commerce",
      client: "Online Store",
      image: "/placeholder.svg?height=300&width=400",
      description:
        "Integrated marketing strategy across multiple channels for an online electronics store.",
      results: [
        "250% increase in revenue",
        "Expanded to 3 new markets",
        "Built loyal customer base",
      ],
      year: "2024",
      link: "https://example.com",
    },
  ];

  const filteredProjects = projects.filter((project) => {
    const matchesCategory =
      selectedCategory === "All" || project.category === selectedCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleWhatsApp = (projectTitle) => {
    const phoneNumber = "1234567890";
    const message = `Hi! I saw your work on "${projectTitle}" and I'm interested in similar services for my business. Can we discuss?`;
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
      <section className="py-20 ">
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold mb-6 text-white"
          >
            Our Work
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-xl md:text-2xl max-w-3xl mx-auto text-gray-300"
          >
            Explore our portfolio of successful digital marketing campaigns and
            projects
          </motion.p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 ">
        <div className="container mx-auto px-4 py-4 bg-white/20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center ">
            {[
              { number: "500+", label: "Projects Completed" },
              { number: "200+", label: "Happy Clients" },
              { number: "15+", label: "Industries Served" },
              { number: "300%", label: "Average ROI Increase" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="text-3xl font-bold text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-white/40">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 " />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-3xl border border-gray-300  focus:ring-2 focus:ring-yellow focus:border-transparent text-black"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="text-gray-400 w-5 h-5" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow focus:border-transparent text-black"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 mb-8 px-4 py-4 bg-white/20">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-3xl transition-colors duration-300 ${
                  selectedCategory === category
                    ? "border border-black text-white "
                    : "bg-gray-100 text-gray-600 hover:bg-yellow hover:text-black"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="pb-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 border-none">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden group cursor-pointer rounded-3xl">
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="flex space-x-4">
                        <button className="bg-white text-black p-3 rounded-lg hover:bg-gray-100 transition-colors duration-300">
                          <Eye className="w-5 h-5" />
                        </button>
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-yellow text-white p-3 rounded-lg hover:bg-yellow/80 transition-colors duration-300"
                        >
                          <ExternalLink className="w-5 h-5" />
                        </a>
                      </div>
                    </div>
                    <div className="absolute top-4 left-4">
                      <span className="bg-yellow text-white px-3 py-1 rounded-lg text-sm font-semibold">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2 text-black group-hover:text-white transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 group-hover:text-gray-300 mb-4 transition-colors duration-300">
                      {project.description}
                    </p>

                    <div className="flex justify-between items-center text-sm text-gray-500 group-hover:text-gray-400 mb-4 transition-colors duration-300">
                      <span>{project.client}</span>
                      <span>{project.year}</span>
                    </div>

                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        className="flex-1 text-black bg-black/30 hover:bg-white hover:text-black  rounded-3xl"
                      >
                        View Details
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleWhatsApp(project.title)}
                        className="flex-1 hover:bg-white hover:text-black text-white bg-[#dc2751] border-none rounded-3xl"
                      >
                        <MessageCircle className="mr-2 w-4 h-4" />
                        Similar Project
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">
                No projects found matching your criteria.
              </p>
            </div>
          )}
        </div>
      </section>
    </motion.div>
  );
};

export default Works;

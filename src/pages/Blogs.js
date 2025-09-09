"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Filter,
  Calendar,
  User,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import Card from "../components/UI/Card";
import Button from "../components/UI/Button";

const Blogs = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "SEO",
    "Social Media",
    "PPC",
    "Web Development",
    "Content Marketing",
    "Digital Trends",
  ];

  const blogPosts = [
    {
      id: 1,
      title: "10 SEO Trends That Will Dominate 2024",
      slug: "seo-trends-2024",
      category: "SEO",
      excerpt:
        "Discover the latest SEO trends and strategies that will help your website rank higher in search results this year.",
      content: "Full blog content would go here...",
      image: "/placeholder.svg?height=300&width=500",
      author: "Mike Chen",
      authorImage: "/placeholder.svg?height=40&width=40",
      date: "2024-01-15",
      readTime: "8 min read",
      tags: ["SEO", "Google", "Rankings", "Algorithm"],
      featured: true,
    },
    {
      id: 2,
      title: "Social Media Marketing Strategy for Small Businesses",
      slug: "social-media-strategy-small-business",
      category: "Social Media",
      excerpt:
        "Learn how small businesses can create effective social media strategies that drive engagement and sales.",
      content: "Full blog content would go here...",
      image: "/placeholder.svg?height=300&width=500",
      author: "Sarah Johnson",
      authorImage: "/placeholder.svg?height=40&width=40",
      date: "2024-01-12",
      readTime: "6 min read",
      tags: ["Social Media", "Small Business", "Strategy", "Engagement"],
      featured: false,
    },
    {
      id: 3,
      title: "The Complete Guide to Google Ads in 2024",
      slug: "google-ads-guide-2024",
      category: "PPC",
      excerpt:
        "Master Google Ads with our comprehensive guide covering everything from setup to optimization.",
      content: "Full blog content would go here...",
      image: "/placeholder.svg?height=300&width=500",
      author: "David Wilson",
      authorImage: "/placeholder.svg?height=40&width=40",
      date: "2024-01-10",
      readTime: "12 min read",
      tags: ["Google Ads", "PPC", "Advertising", "ROI"],
      featured: true,
    },
    {
      id: 4,
      title: "Website Speed Optimization: A Developer's Guide",
      slug: "website-speed-optimization-guide",
      category: "Web Development",
      excerpt:
        "Improve your website's loading speed with these proven optimization techniques and best practices.",
      content: "Full blog content would go here...",
      image: "/placeholder.svg?height=300&width=500",
      author: "Mike Chen",
      authorImage: "/placeholder.svg?height=40&width=40",
      date: "2024-01-08",
      readTime: "10 min read",
      tags: ["Web Development", "Performance", "Speed", "Optimization"],
      featured: false,
    },
    {
      id: 5,
      title: "Content Marketing ROI: How to Measure Success",
      slug: "content-marketing-roi-measurement",
      category: "Content Marketing",
      excerpt:
        "Learn how to track and measure the ROI of your content marketing efforts with actionable metrics.",
      content: "Full blog content would go here...",
      image: "/placeholder.svg?height=300&width=500",
      author: "Alex Thompson",
      authorImage: "/placeholder.svg?height=40&width=40",
      date: "2024-01-05",
      readTime: "7 min read",
      tags: ["Content Marketing", "ROI", "Analytics", "Metrics"],
      featured: false,
    },
    {
      id: 6,
      title: "AI in Digital Marketing: Opportunities and Challenges",
      slug: "ai-digital-marketing-opportunities-challenges",
      category: "Digital Trends",
      excerpt:
        "Explore how artificial intelligence is transforming digital marketing and what it means for businesses.",
      content: "Full blog content would go here...",
      image: "/placeholder.svg?height=300&width=500",
      author: "Emily Davis",
      authorImage: "/placeholder.svg?height=40&width=40",
      date: "2024-01-03",
      readTime: "9 min read",
      tags: ["AI", "Digital Marketing", "Technology", "Future"],
      featured: true,
    },
    {
      id: 7,
      title: "Local SEO Checklist for 2024",
      slug: "local-seo-checklist-2024",
      category: "SEO",
      excerpt:
        "Optimize your local search presence with this comprehensive checklist for local businesses.",
      content: "Full blog content would go here...",
      image: "/placeholder.svg?height=300&width=500",
      author: "Lisa Rodriguez",
      authorImage: "/placeholder.svg?height=40&width=40",
      date: "2024-01-01",
      readTime: "5 min read",
      tags: ["Local SEO", "Google My Business", "Local Search", "Checklist"],
      featured: false,
    },
    {
      id: 8,
      title: "Instagram Marketing: Best Practices for 2024",
      slug: "instagram-marketing-best-practices-2024",
      category: "Social Media",
      excerpt:
        "Maximize your Instagram marketing results with these proven strategies and best practices.",
      content: "Full blog content would go here...",
      image: "/placeholder.svg?height=300&width=500",
      author: "Jessica Kim",
      authorImage: "/placeholder.svg?height=40&width=40",
      date: "2023-12-28",
      readTime: "8 min read",
      tags: ["Instagram", "Social Media", "Marketing", "Best Practices"],
      featured: false,
    },
  ];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory =
      selectedCategory === "All" || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase())
      );
    return matchesCategory && matchesSearch;
  });

  const featuredPosts = filteredPosts.filter((post) => post.featured);
  const regularPosts = filteredPosts.filter((post) => !post.featured);

  const handleWhatsApp = () => {
    const phoneNumber = "1234567890";
    const message =
      "Hi! I read your blog and I'm interested in learning more about your digital marketing services.";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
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
            Digital Marketing Blog
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-xl md:text-2xl max-w-3xl mx-auto"
          >
            Stay updated with the latest trends, tips, and insights in digital
            marketing
          </motion.p>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="text-gray-400 w-5 h-5" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent"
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
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full transition-colors duration-300 ${
                  selectedCategory === category
                    ? "bg-violet-600 text-white"
                    : "bg-white text-gray-600 hover:bg-violet-100 hover:text-violet-600"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      {featuredPosts.length > 0 && (
        <section className="py-20">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold mb-4">Featured Articles</h2>
              <p className="text-xl text-gray-600">
                Our most popular and insightful content
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
              {featuredPosts.slice(0, 2).map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="blog-card overflow-hidden h-full">
                    <div className="relative overflow-hidden">
                      <img
                        src={post.image || "/placeholder.svg"}
                        alt={post.title}
                        className="blog-image w-full h-64 object-cover"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="bg-violet-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                          Featured
                        </span>
                      </div>
                      <div className="absolute top-4 right-4">
                        <span className="bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                          {post.readTime}
                        </span>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center mb-3">
                        <span className="bg-violet-100 text-violet-600 px-3 py-1 rounded-full text-sm font-semibold mr-3">
                          {post.category}
                        </span>
                        <div className="flex items-center text-sm text-gray-500">
                          <Calendar className="w-4 h-4 mr-1" />
                          {formatDate(post.date)}
                        </div>
                      </div>

                      <h3 className="text-xl font-bold mb-3 hover:text-violet-600 transition-colors duration-300">
                        <Link to={`/blogs/${post.slug}`}>{post.title}</Link>
                      </h3>

                      <p className="text-gray-600 mb-4">{post.excerpt}</p>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <img
                            src={post.authorImage || "/placeholder.svg"}
                            alt={post.author}
                            className="w-8 h-8 rounded-full mr-3"
                          />
                          <div>
                            <div className="text-sm font-semibold">
                              {post.author}
                            </div>
                          </div>
                        </div>

                        <Link to={`/blogs/${post.slug}`}>
                          <Button
                            size="sm"
                            variant="outline"
                            className="bg-transparent"
                          >
                            Read More
                            <ArrowRight className="ml-2 w-4 h-4" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Regular Posts */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Latest Articles</h2>
            <p className="text-xl text-gray-600">
              Stay informed with our latest insights and tips
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="blog-card overflow-hidden h-full">
                  <div className="relative overflow-hidden">
                    <img
                      src={post.image || "/placeholder.svg"}
                      alt={post.title}
                      className="blog-image w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 right-4">
                      <span className="bg-black/70 text-white px-2 py-1 rounded text-sm">
                        {post.readTime}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center mb-3">
                      <span className="bg-violet-100 text-violet-600 px-2 py-1 rounded text-sm font-semibold mr-3">
                        {post.category}
                      </span>
                      <div className="flex items-center text-sm text-gray-500">
                        <Calendar className="w-4 h-4 mr-1" />
                        {formatDate(post.date)}
                      </div>
                    </div>

                    <h3 className="text-lg font-bold mb-3 hover:text-violet-600 transition-colors duration-300">
                      <Link to={`/blogs/${post.slug}`}>{post.title}</Link>
                    </h3>

                    <p className="text-gray-600 mb-4 text-sm">{post.excerpt}</p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <img
                          src={post.authorImage || "/placeholder.svg"}
                          alt={post.author}
                          className="w-6 h-6 rounded-full mr-2"
                        />
                        <div className="text-sm text-gray-600">
                          {post.author}
                        </div>
                      </div>

                      <Link to={`/blogs/${post.slug}`}>
                        <Button size="sm" variant="ghost">
                          Read More
                          <ArrowRight className="ml-1 w-3 h-3" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">
                No articles found matching your criteria.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="p-8 md:p-12 text-center bg-gradient-to-r from-violet-50 to-purple-50">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
              <p className="text-xl text-gray-600 mb-8">
                Subscribe to our newsletter and never miss the latest digital
                marketing insights
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                />
                <Button>Subscribe</Button>
              </div>
            </motion.div>
          </Card>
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
              Ready to Implement These Strategies?
            </h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Let our experts help you apply these insights to grow your
              business
            </p>
            <Button onClick={handleWhatsApp} variant="secondary" size="lg">
              <MessageCircle className="mr-2 w-5 h-5" />
              Get Expert Help
            </Button>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Blogs;

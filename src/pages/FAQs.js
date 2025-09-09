"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ChevronDown,
  ChevronUp,
  Search,
  MessageCircle,
  Phone,
  Mail,
} from "lucide-react";
import Card from "../components/UI/Card";
import Button from "../components/UI/Button";

const FAQs = () => {
  const [openFAQ, setOpenFAQ] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "General",
    "Services",
    "Pricing",
    "Process",
    "Technical",
    "Support",
  ];

  const faqs = [
    {
      id: 1,
      category: "General",
      question: "What services does DigitalPro offer?",
      answer:
        "We offer comprehensive digital marketing services including SEO optimization, social media marketing, PPC advertising, content marketing, web development, and analytics & reporting. Our goal is to provide end-to-end solutions for your digital marketing needs.",
    },
    {
      id: 2,
      category: "General",
      question: "How long has DigitalPro been in business?",
      answer:
        "DigitalPro has been helping businesses grow online for over 5 years. We've completed 500+ projects and served 200+ happy clients across various industries.",
    },
    {
      id: 3,
      category: "Services",
      question: "How long does it take to see results from SEO?",
      answer:
        "SEO is a long-term strategy. While some improvements can be seen within 2-3 months, significant results typically appear after 4-6 months of consistent optimization. The timeline depends on your industry competitiveness, current website status, and target keywords.",
    },
    {
      id: 4,
      category: "Services",
      question: "Do you provide social media content creation?",
      answer:
        "Yes! Our social media marketing service includes complete content creation, including graphics, videos, captions, and posting schedules. We create engaging content tailored to your brand voice and target audience across all major platforms.",
    },
    {
      id: 5,
      category: "Services",
      question: "Can you help with website development?",
      answer:
        "We offer complete web development services including responsive design, e-commerce solutions, CMS integration, and performance optimization. Our websites are built to convert visitors into customers while providing excellent user experience.",
    },
    {
      id: 6,
      category: "Pricing",
      question: "What are your pricing models?",
      answer:
        "We offer flexible pricing models including monthly retainers, project-based pricing, and performance-based packages. Our Starter plan begins at $499/month, Professional at $999/month, and Enterprise at $1,999/month. We also provide custom packages based on specific needs.",
    },
    {
      id: 7,
      category: "Pricing",
      question: "Do you offer free consultations?",
      answer:
        "Yes! We provide free 30-minute consultations for new clients. During this call, we'll discuss your business goals, current challenges, and how our services can help you achieve success. No obligation required.",
    },
    {
      id: 8,
      category: "Pricing",
      question: "Are there any setup fees?",
      answer:
        "No, we don't charge any setup fees for our standard service packages. You only pay the monthly retainer or project fee. Any additional costs will be discussed and approved before implementation.",
    },
    {
      id: 9,
      category: "Process",
      question: "What is your typical project timeline?",
      answer:
        "Project timelines vary by service: SEO campaigns typically run 6-12 months, web development projects take 4-8 weeks, PPC campaigns can start within 1-2 weeks, and social media management is ongoing. We'll provide detailed timelines during our initial consultation.",
    },
    {
      id: 10,
      category: "Process",
      question: "How do you measure success?",
      answer:
        "We use various KPIs depending on your goals: organic traffic growth, keyword rankings, conversion rates, social media engagement, lead generation, and ROI. We provide detailed monthly reports showing progress and insights.",
    },
    {
      id: 11,
      category: "Process",
      question: "Will I have a dedicated account manager?",
      answer:
        "Yes! All Professional and Enterprise plan clients get a dedicated account manager. Starter plan clients have access to our support team. Your account manager will be your primary point of contact for strategy, updates, and questions.",
    },
    {
      id: 12,
      category: "Technical",
      question: "Do you work with existing websites or only build new ones?",
      answer:
        "We work with both! We can optimize and improve your existing website or build a completely new one from scratch. Our team is experienced with all major platforms including WordPress, Shopify, Wix, and custom solutions.",
    },
    {
      id: 13,
      category: "Technical",
      question: "What tools and platforms do you use?",
      answer:
        "We use industry-leading tools including Google Analytics, Google Ads, Facebook Business Manager, SEMrush, Ahrefs, Hootsuite, Mailchimp, and many others. We select the best tools for each specific project and client needs.",
    },
    {
      id: 14,
      category: "Technical",
      question: "Do you provide website hosting?",
      answer:
        "While we don't provide hosting directly, we can recommend reliable hosting providers and help with setup. We work with all major hosting platforms and can assist with migration if needed.",
    },
    {
      id: 15,
      category: "Support",
      question: "What kind of support do you provide?",
      answer:
        "We provide comprehensive support via email, phone, and WhatsApp. Response times vary by plan: Starter (24-48 hours), Professional (12-24 hours), Enterprise (2-4 hours). We also offer emergency support for critical issues.",
    },
    {
      id: 16,
      category: "Support",
      question: "Can I cancel my service anytime?",
      answer:
        "Yes, you can cancel your monthly service with 30 days notice. For project-based work, cancellation terms depend on the project stage. We aim to be flexible and work with clients to find mutually beneficial solutions.",
    },
    {
      id: 17,
      category: "Support",
      question: "Do you provide training for our team?",
      answer:
        "Yes! We offer training sessions for your internal team on various topics including basic SEO, social media best practices, Google Analytics, and content creation. Training can be included in Enterprise packages or purchased separately.",
    },
    {
      id: 18,
      category: "General",
      question: "What industries do you work with?",
      answer:
        "We work with businesses across all industries including e-commerce, healthcare, technology, restaurants, real estate, professional services, manufacturing, and more. Our strategies are customized for each industry's unique challenges and opportunities.",
    },
    {
      id: 19,
      category: "Services",
      question: "Do you handle local SEO?",
      answer:
        "Local SEO is one of our specialties. We optimize Google My Business profiles, manage local citations, implement schema markup, and create location-specific content to help you dominate local search results.",
    },
    {
      id: 20,
      category: "Process",
      question: "How often will I receive reports?",
      answer:
        "Reporting frequency depends on your plan: Starter clients receive monthly reports, Professional clients get bi-weekly reports, and Enterprise clients receive weekly reports plus real-time dashboard access. All reports include actionable insights and recommendations.",
    },
  ];

  const filteredFAQs = faqs.filter((faq) => {
    const matchesCategory =
      selectedCategory === "All" || faq.category === selectedCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFAQ = (id) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  const handleWhatsApp = () => {
    const phoneNumber = "1234567890";
    const message =
      "Hi! I have some questions about your services that aren't covered in your FAQ. Can you help me?";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");
  };

  const handleCall = () => {
    window.location.href = "tel:+1234567890";
  };

  const handleEmail = () => {
    window.location.href = "mailto:info@digitalpro.com";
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
            Frequently Asked Questions
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-xl md:text-2xl max-w-3xl mx-auto"
          >
            Find answers to common questions about our services and processes
          </motion.p>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search FAQs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                />
              </div>

              {/* Category Filter */}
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

            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2 justify-center">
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
        </div>
      </section>

      {/* FAQ List */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-4">
            {filteredFAQs.map((faq, index) => (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="overflow-hidden">
                  <button
                    onClick={() => toggleFAQ(faq.id)}
                    className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-300"
                  >
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <span className="bg-violet-100 text-violet-600 px-2 py-1 rounded text-xs font-semibold mr-3">
                          {faq.category}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {faq.question}
                      </h3>
                    </div>
                    <div className="ml-4">
                      {openFAQ === faq.id ? (
                        <ChevronUp className="w-5 h-5 text-violet-600" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                  </button>

                  <div
                    className={`faq-answer ${openFAQ === faq.id ? "open" : ""}`}
                  >
                    <div className="px-6 pb-6">
                      <p className="text-gray-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}

            {filteredFAQs.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">
                  No FAQs found matching your search criteria.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Still Have Questions?</h2>
            <p className="text-xl text-gray-600 mb-8">
              Can't find what you're looking for? Our team is here to help!
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="p-6 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 text-green-600 rounded-full mb-4">
                <MessageCircle className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold mb-2">WhatsApp</h3>
              <p className="text-gray-600 mb-4">
                Get instant answers via WhatsApp
              </p>
              <Button onClick={handleWhatsApp} size="sm" className="w-full">
                Chat Now
              </Button>
            </Card>

            <Card className="p-6 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-600 rounded-full mb-4">
                <Phone className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Phone</h3>
              <p className="text-gray-600 mb-4">
                Speak with our experts directly
              </p>
              <Button
                onClick={handleCall}
                variant="outline"
                size="sm"
                className="w-full bg-transparent"
              >
                Call Now
              </Button>
            </Card>

            <Card className="p-6 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-violet-100 text-violet-600 rounded-full mb-4">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Email</h3>
              <p className="text-gray-600 mb-4">Send us a detailed message</p>
              <Button
                onClick={handleEmail}
                variant="outline"
                size="sm"
                className="w-full bg-transparent"
              >
                Email Us
              </Button>
            </Card>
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
            <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Now that you have your answers, let's discuss how we can help grow
              your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={handleWhatsApp} variant="secondary" size="lg">
                <MessageCircle className="mr-2 w-5 h-5" />
                Start Conversation
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-violet-600 bg-transparent"
              >
                View Our Services
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default FAQs;

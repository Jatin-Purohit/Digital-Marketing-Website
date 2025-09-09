"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  Clock,
  CheckCircle,
} from "lucide-react";
import Button from "../components/UI/Button";
import Card from "../components/UI/Card";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
    budget: "",
    timeline: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const services = [
    "SEO Optimization",
    "Social Media Marketing",
    "PPC Advertising",
    "Content Marketing",
    "Web Development",
    "Analytics & Reporting",
    "Other",
  ];

  const budgetRanges = [
    "Under $1,000",
    "$1,000 - $5,000",
    "$5,000 - $10,000",
    "$10,000 - $25,000",
    "$25,000+",
  ];

  const timelines = [
    "ASAP",
    "Within 1 month",
    "1-3 months",
    "3-6 months",
    "6+ months",
  ];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleWhatsAppSubmit = () => {
    const phoneNumber = "1234567890";
    const message = `Hi! I'd like to discuss a project:

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Service: ${formData.service}
Budget: ${formData.budget}
Timeline: ${formData.timeline}
Message: ${formData.message}`;

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      // Reset form after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: "",
          email: "",
          phone: "",
          service: "",
          message: "",
          budget: "",
          timeline: "",
        });
      }, 3000);
    }, 2000);
  };

  const handleDirectWhatsApp = () => {
    const phoneNumber = "1234567890";
    const message =
      "Hi! I'm interested in your digital marketing services. Can we discuss my requirements?";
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
      className="pt-20 bg-black text-white"
    >
      {/* Hero Section */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold mb-6 text-white"
          >
            Let's Start Your Project
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-xl md:text-2xl max-w-3xl mx-auto text-gray-300"
          >
            Ready to transform your digital presence? Get in touch with our
            experts today.
          </motion.p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <Card
              className="p-8 text-center group cursor-pointer"
              onClick={handleDirectWhatsApp}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500 text-white rounded-lg mb-4 group-hover:bg-yellow transition-all duration-300">
                <MessageCircle className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-black group-hover:text-white transition-colors duration-300">
                WhatsApp
              </h3>
              <p className="text-gray-600 group-hover:text-gray-300 mb-4 transition-colors duration-300">
                Get instant responses on WhatsApp
              </p>
              <p className="text-green-600 group-hover:text-white font-semibold transition-colors duration-300">
                Chat Now
              </p>
            </Card>

            <Card
              className="p-8 text-center group cursor-pointer"
              onClick={handleCall}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-500 text-white rounded-lg mb-4 group-hover:bg-yellow transition-all duration-300">
                <Phone className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-black group-hover:text-white transition-colors duration-300">
                Phone
              </h3>
              <p className="text-gray-600 group-hover:text-gray-300 mb-4 transition-colors duration-300">
                Speak directly with our team
              </p>
              <p className="text-blue-600 group-hover:text-white font-semibold transition-colors duration-300">
                +1 (234) 567-8900
              </p>
            </Card>

            <Card
              className="p-8 text-center group cursor-pointer"
              onClick={handleEmail}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow text-white rounded-lg mb-4 group-hover:bg-yellow transition-all duration-300">
                <Mail className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-black group-hover:text-white transition-colors duration-300">
                Email
              </h3>
              <p className="text-gray-600 group-hover:text-gray-300 mb-4 transition-colors duration-300">
                Send us a detailed message
              </p>
              <p className="text-yellow group-hover:text-white font-semibold transition-colors duration-300">
                info@digitalpro.com
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-3xl font-bold mb-8 text-white">
                  Send Us a Message
                </h2>

                {isSubmitted ? (
                  <Card className="p-8 text-center">
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-green-600 mb-2">
                      Message Sent!
                    </h3>
                    <p className="text-gray-600">
                      We'll get back to you within 24 hours.
                    </p>
                  </Card>
                ) : (
                  <Card className="p-8">
                    <form onSubmit={handleFormSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-black mb-2">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow focus:border-transparent transition-colors duration-300 text-black"
                            placeholder="Your full name"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-black mb-2">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow focus:border-transparent transition-colors duration-300 text-black"
                            placeholder="your@email.com"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-black mb-2">
                            Phone Number *
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow focus:border-transparent transition-colors duration-300 text-black"
                            placeholder="+1 (234) 567-8900"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-black mb-2">
                            Service Needed *
                          </label>
                          <select
                            name="service"
                            value={formData.service}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow focus:border-transparent transition-colors duration-300 text-black"
                          >
                            <option value="">Select a service</option>
                            {services.map((service) => (
                              <option key={service} value={service}>
                                {service}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-black mb-2">
                            Budget Range
                          </label>
                          <select
                            name="budget"
                            value={formData.budget}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow focus:border-transparent transition-colors duration-300 text-black"
                          >
                            <option value="">Select budget range</option>
                            {budgetRanges.map((budget) => (
                              <option key={budget} value={budget}>
                                {budget}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-black mb-2">
                            Timeline
                          </label>
                          <select
                            name="timeline"
                            value={formData.timeline}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow focus:border-transparent transition-colors duration-300 text-black"
                          >
                            <option value="">Select timeline</option>
                            {timelines.map((timeline) => (
                              <option key={timeline} value={timeline}>
                                {timeline}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-black mb-2">
                          Project Details
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          rows={5}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow focus:border-transparent transition-colors duration-300 text-black"
                          placeholder="Tell us about your project requirements..."
                        />
                      </div>

                      <div className="flex flex-col sm:flex-row gap-4">
                        <Button
                          type="submit"
                          disabled={isSubmitting}
                          className="flex-1"
                        >
                          {isSubmitting ? (
                            <>
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                              Sending...
                            </>
                          ) : (
                            <>
                              <Send className="mr-2 w-4 h-4" />
                              Send Message
                            </>
                          )}
                        </Button>
                        <Button
                          type="button"
                          variant="secondary"
                          onClick={handleWhatsAppSubmit}
                          className="flex-1"
                        >
                          <MessageCircle className="mr-2 w-4 h-4" />
                          Send via WhatsApp
                        </Button>
                      </div>
                    </form>
                  </Card>
                )}
              </motion.div>
            </div>

            {/* Contact Information */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="text-3xl font-bold mb-8 text-white">
                    Get in Touch
                  </h2>
                  <p className="text-gray-300 text-lg mb-8">
                    We're here to help you succeed. Choose the best way to reach
                    us and let's start building something amazing together.
                  </p>
                </div>

                <Card className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <MapPin className="w-6 h-6 text-yellow" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2 text-black">
                        Office Address
                      </h3>
                      <p className="text-gray-600">
                        123 Business Street
                        <br />
                        Suite 100
                        <br />
                        City, State 12345
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <Clock className="w-6 h-6 text-yellow" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2 text-black">
                        Business Hours
                      </h3>
                      <div className="text-gray-600 space-y-1">
                        <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                        <p>Saturday: 10:00 AM - 4:00 PM</p>
                        <p>Sunday: Closed</p>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <MessageCircle className="w-6 h-6 text-yellow" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2 text-black">
                        Quick Response
                      </h3>
                      <p className="text-gray-600 mb-4">
                        Need immediate assistance? WhatsApp us for the fastest
                        response time.
                      </p>
                      <Button onClick={handleDirectWhatsApp} size="sm">
                        <MessageCircle className="mr-2 w-4 h-4" />
                        WhatsApp Now
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4 text-black">Find Us</h2>
            <p className="text-gray-600">
              Visit our office or schedule a virtual meeting
            </p>
          </motion.div>

          <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">
                Interactive map would be integrated here
              </p>
              <p className="text-sm text-gray-500">
                123 Business Street, Suite 100, City, State 12345
              </p>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Contact;

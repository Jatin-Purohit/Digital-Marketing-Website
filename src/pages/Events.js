"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  MessageCircle,
  Filter,
  Search,
} from "lucide-react";
import Card from "../components/UI/Card";
import Button from "../components/UI/Button";

const Events = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const categories = [
    "All",
    "Webinar",
    "Workshop",
    "Conference",
    "Networking",
    "Training",
  ];

  const events = [
    {
      id: 1,
      title: "Digital Marketing Trends 2024",
      category: "Webinar",
      date: "2024-02-15",
      time: "2:00 PM - 3:30 PM EST",
      location: "Online",
      image: "/placeholder.svg?height=300&width=400",
      description:
        "Join us for an exclusive webinar covering the latest digital marketing trends and strategies for 2024.",
      speakers: ["John Smith - CEO", "Sarah Johnson - Head of Marketing"],
      attendees: 250,
      price: "Free",
      status: "upcoming",
      agenda: [
        "AI in Digital Marketing",
        "Social Commerce Trends",
        "Privacy-First Marketing",
        "Q&A Session",
      ],
    },
    {
      id: 2,
      title: "SEO Masterclass Workshop",
      category: "Workshop",
      date: "2024-02-20",
      time: "10:00 AM - 4:00 PM EST",
      location: "New York, NY",
      image: "/placeholder.svg?height=300&width=400",
      description:
        "Hands-on workshop covering advanced SEO techniques and strategies to boost your search rankings.",
      speakers: ["Mike Chen - Technical Director"],
      attendees: 50,
      price: "$299",
      status: "upcoming",
      agenda: [
        "Technical SEO Audit",
        "Keyword Research Strategies",
        "Link Building Techniques",
        "Local SEO Optimization",
      ],
    },
    {
      id: 3,
      title: "Social Media Marketing Conference",
      category: "Conference",
      date: "2024-03-10",
      time: "9:00 AM - 6:00 PM EST",
      location: "Los Angeles, CA",
      image: "/placeholder.svg?height=300&width=400",
      description:
        "Full-day conference featuring industry experts sharing the latest social media marketing strategies.",
      speakers: [
        "Sarah Johnson - Head of Marketing",
        "Emily Davis - Creative Director",
      ],
      attendees: 500,
      price: "$499",
      status: "upcoming",
      agenda: [
        "Platform-Specific Strategies",
        "Content Creation Workshop",
        "Influencer Marketing Panel",
        "Networking Lunch",
      ],
    },
    {
      id: 4,
      title: "PPC Advertising Bootcamp",
      category: "Training",
      date: "2024-01-25",
      time: "1:00 PM - 5:00 PM EST",
      location: "Online",
      image: "/placeholder.svg?height=300&width=400",
      description:
        "Intensive training session on Google Ads and Facebook Ads optimization strategies.",
      speakers: ["David Wilson - PPC Specialist"],
      attendees: 150,
      price: "$199",
      status: "completed",
      agenda: [
        "Campaign Setup & Structure",
        "Keyword Research & Bidding",
        "Ad Copy Optimization",
        "Performance Analysis",
      ],
    },
    {
      id: 5,
      title: "Digital Marketing Networking Mixer",
      category: "Networking",
      date: "2024-02-28",
      time: "6:00 PM - 9:00 PM EST",
      location: "Chicago, IL",
      image: "/placeholder.svg?height=300&width=400",
      description:
        "Connect with fellow marketers, share experiences, and build valuable professional relationships.",
      speakers: ["Various Industry Professionals"],
      attendees: 100,
      price: "$49",
      status: "upcoming",
      agenda: [
        "Welcome Reception",
        "Speed Networking",
        "Panel Discussion",
        "Cocktail Hour",
      ],
    },
    {
      id: 6,
      title: "Content Marketing Strategy Workshop",
      category: "Workshop",
      date: "2024-03-15",
      time: "11:00 AM - 3:00 PM EST",
      location: "Online",
      image: "/placeholder.svg?height=300&width=400",
      description:
        "Learn how to create compelling content that drives engagement and conversions.",
      speakers: ["Alex Thompson - Content Manager"],
      attendees: 75,
      price: "$149",
      status: "upcoming",
      agenda: [
        "Content Strategy Framework",
        "Storytelling Techniques",
        "Content Distribution",
        "Performance Measurement",
      ],
    },
  ];

  const filteredEvents = events.filter((event) => {
    const matchesCategory =
      selectedCategory === "All" || event.category === selectedCategory;
    const matchesSearch =
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const upcomingEvents = filteredEvents.filter(
    (event) => event.status === "upcoming"
  );
  const pastEvents = filteredEvents.filter(
    (event) => event.status === "completed"
  );

  const handleWhatsApp = (eventTitle) => {
    const phoneNumber = "1234567890";
    const message = `Hi! I'm interested in the "${eventTitle}" event. Can you provide more details and help me register?`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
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
            Events & Workshops
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-xl md:text-2xl max-w-3xl mx-auto"
          >
            Join our educational events and connect with industry professionals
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
                placeholder="Search events..."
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

      {/* Upcoming Events */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Upcoming Events</h2>
            <p className="text-xl text-gray-600">
              Don't miss these exciting opportunities to learn and network
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden h-full">
                  <div className="relative">
                    <img
                      src={event.image || "/placeholder.svg"}
                      alt={event.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-violet-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        {event.category}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        {event.price}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-3">
                      {event.title}
                    </h3>
                    <p className="text-gray-600 mb-4 text-sm">
                      {event.description}
                    </p>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-sm text-gray-500">
                        <Calendar className="w-4 h-4 mr-2" />
                        {formatDate(event.date)}
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <Clock className="w-4 h-4 mr-2" />
                        {event.time}
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <MapPin className="w-4 h-4 mr-2" />
                        {event.location}
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <Users className="w-4 h-4 mr-2" />
                        {event.attendees} attendees
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="font-semibold text-sm mb-2">Speakers:</h4>
                      <ul className="text-sm text-gray-600">
                        {event.speakers.map((speaker, speakerIndex) => (
                          <li key={speakerIndex}>• {speaker}</li>
                        ))}
                      </ul>
                    </div>

                    <Button
                      onClick={() => handleWhatsApp(event.title)}
                      className="w-full"
                    >
                      <MessageCircle className="mr-2 w-4 h-4" />
                      Register via WhatsApp
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Events */}
      {pastEvents.length > 0 && (
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold mb-4">Past Events</h2>
              <p className="text-xl text-gray-600">
                Check out our previous successful events
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {pastEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="overflow-hidden h-full opacity-75">
                    <div className="relative">
                      <img
                        src={event.image || "/placeholder.svg"}
                        alt={event.title}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="bg-gray-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                          {event.category}
                        </span>
                      </div>
                      <div className="absolute top-4 right-4">
                        <span className="bg-gray-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                          Completed
                        </span>
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-semibold mb-3">
                        {event.title}
                      </h3>
                      <p className="text-gray-600 mb-4 text-sm">
                        {event.description}
                      </p>

                      <div className="space-y-2 mb-4">
                        <div className="flex items-center text-sm text-gray-500">
                          <Calendar className="w-4 h-4 mr-2" />
                          {formatDate(event.date)}
                        </div>
                        <div className="flex items-center text-sm text-gray-500">
                          <Users className="w-4 h-4 mr-2" />
                          {event.attendees} attended
                        </div>
                      </div>

                      <Button
                        onClick={() => handleWhatsApp("similar events")}
                        variant="outline"
                        className="w-full bg-transparent"
                      >
                        <MessageCircle className="mr-2 w-4 h-4" />
                        Notify for Similar Events
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-violet-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">
              Want to Host an Event With Us?
            </h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              We're always looking for opportunities to collaborate and share
              knowledge with the community.
            </p>
            <Button
              onClick={() => handleWhatsApp("hosting an event")}
              variant="secondary"
              size="lg"
            >
              <MessageCircle className="mr-2 w-5 h-5" />
              Discuss Partnership
            </Button>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Events;

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Filter, Search, Eye, Download, Play, X } from "lucide-react";
import Card from "../components/UI/Card";
import Button from "../components/UI/Button";
import Modal from "../components/UI/Modal";

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const categories = [
    "All",
    "Images",
    "Videos",
    "Web Design",
    "Branding",
    "Social Media",
    "Print Design",
  ];

  const mediaItems = [
    {
      id: 1,
      title: "E-commerce Website Design",
      category: "Web Design",
      type: "image",
      thumbnail: "/placeholder.svg?height=300&width=400",
      fullImage: "/placeholder.svg?height=800&width=1200",
      description:
        "Modern e-commerce website with clean design and user-friendly interface",
      client: "Fashion Retailer",
      date: "2024-01-15",
      tags: ["responsive", "e-commerce", "modern"],
    },
    {
      id: 2,
      title: "Brand Identity Package",
      category: "Branding",
      type: "image",
      thumbnail: "/placeholder.svg?height=300&width=400",
      fullImage: "/placeholder.svg?height=800&width=1200",
      description:
        "Complete brand identity including logo, colors, and typography",
      client: "Tech Startup",
      date: "2024-01-10",
      tags: ["logo", "branding", "identity"],
    },
    {
      id: 3,
      title: "Social Media Campaign",
      category: "Social Media",
      type: "video",
      thumbnail: "/placeholder.svg?height=300&width=400",
      videoUrl: "#",
      duration: "1:30",
      description:
        "Engaging social media video campaign that increased engagement by 400%",
      client: "Restaurant Chain",
      date: "2024-01-05",
      tags: ["social", "video", "campaign"],
    },
    // Add more media items...
  ];

  const filteredMedia = mediaItems.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" ||
      (selectedCategory === "Images" && item.type === "image") ||
      (selectedCategory === "Videos" && item.type === "video") ||
      item.category === selectedCategory;

    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase())
      );

    return matchesCategory && matchesSearch;
  });

  const handleMediaClick = (media) => {
    setSelectedMedia(media);
    setIsLightboxOpen(true);
  };

  const handleWhatsApp = () => {
    const phoneNumber = "1234567890";
    const message =
      "Hi! I saw your gallery and I'm impressed with your work. I'd like to discuss a similar project for my business.";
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
            Our Gallery
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-xl md:text-2xl max-w-3xl mx-auto"
          >
            Explore our creative work and successful projects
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
                placeholder="Search gallery..."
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

      {/* Gallery Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="masonry">
            {filteredMedia.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="masonry-item"
              >
                <Card
                  className="overflow-hidden group cursor-pointer"
                  onClick={() => handleMediaClick(item)}
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={item.thumbnail || "/placeholder.svg"}
                      alt={item.title}
                      className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="flex space-x-4">
                        <button className="bg-white text-black p-3 rounded-full hover:bg-gray-100 transition-colors duration-300">
                          <Eye className="w-5 h-5" />
                        </button>
                        {item.type === "video" && (
                          <button className="bg-violet-600 text-white p-3 rounded-full hover:bg-violet-700 transition-colors duration-300">
                            <Play className="w-5 h-5" />
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="absolute top-4 left-4">
                      <span className="bg-violet-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        {item.category}
                      </span>
                    </div>
                    {item.type === "video" && (
                      <div className="absolute bottom-4 right-4 bg-black/70 text-white px-2 py-1 rounded text-sm">
                        {item.duration}
                      </div>
                    )}
                  </div>

                  <div className="p-4">
                    <h3 className="text-lg font-semibold mb-2 group-hover:text-violet-600 transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3">
                      {item.description}
                    </p>
                    <div className="flex justify-between items-center text-sm text-gray-500">
                      <span>{item.client}</span>
                      <span>{new Date(item.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {filteredMedia.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">
                No media found matching your criteria.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      <Modal
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        size="xl"
      >
        {selectedMedia && (
          <div className="space-y-4">
            <div className="relative">
              {selectedMedia.type === "image" ? (
                <img
                  src={
                    selectedMedia.fullImage ||
                    selectedMedia.thumbnail ||
                    "/placeholder.svg"
                  }
                  alt={selectedMedia.title}
                  className="w-full h-auto object-contain max-h-96"
                />
              ) : (
                <div className="relative bg-black rounded-lg overflow-hidden">
                  <img
                    src={selectedMedia.thumbnail || "/placeholder.svg"}
                    alt={selectedMedia.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button className="bg-white/90 hover:bg-white text-violet-600 p-4 rounded-full transition-colors duration-300">
                      <Play className="w-8 h-8 ml-1" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-2">{selectedMedia.title}</h3>
              <p className="text-gray-600 mb-4">{selectedMedia.description}</p>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <span className="font-semibold">Client:</span>{" "}
                  {selectedMedia.client}
                </div>
                <div>
                  <span className="font-semibold">Date:</span>{" "}
                  {new Date(selectedMedia.date).toLocaleDateString()}
                </div>
                <div>
                  <span className="font-semibold">Category:</span>{" "}
                  {selectedMedia.category}
                </div>
                <div>
                  <span className="font-semibold">Type:</span>{" "}
                  {selectedMedia.type}
                </div>
              </div>

              <div className="mb-4">
                <span className="font-semibold">Tags:</span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {selectedMedia.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-violet-100 text-violet-600 px-3 py-1 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <Button onClick={handleWhatsApp} className="w-full">
                Request Similar Project
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-violet-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">Inspired by Our Work?</h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Let's create something amazing for your business. Get in touch to
              discuss your project.
            </p>
            <Button onClick={handleWhatsApp} variant="secondary" size="lg">
              Start Your Project
            </Button>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Gallery;

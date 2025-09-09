"use client";

import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, MessageCircle } from "lucide-react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    // { name: "Works", path: "/works" },
    // { name: "About", path: "/about" },
    // {
    //   name: "Pages",
    //   dropdown: [
    //     { name: "Pricing", path: "/pricing" },
    //     { name: "Team", path: "/team" },
    //     { name: "Events", path: "/events" },
    //     { name: "Testimonials", path: "/testimonials" },
    //     { name: "Gallery", path: "/gallery" },
    //     { name: "FAQs", path: "/faqs" },
    //   ],
    // },
    // { name: "Blog", path: "/blogs" },
    // { name: "Contact", path: "/contact" },
  ];

  const handleWhatsApp = () => {
    const phoneNumber = "1234567890";
    const message = "Hi! I'm interested in your digital marketing services.";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");
  };

  // Check if any dropdown item is active
  const isDropdownActive = (dropdownItems) => {
    return dropdownItems.some((item) => location.pathname === item.path);
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "bg-white shadow-lg" : "bg-black"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="text-3xl font-bold">
            <motion.span
              whileHover={{ scale: 1.1 }}
              className={`transition-colors duration-300 ${
                isScrolled ? "text-black" : "text-white"
              }`}
            >
              DigitalPro
            </motion.span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <motion.div
                key={index}
                className="relative group"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                {item.dropdown ? (
                  <div
                    className="relative"
                    onMouseEnter={() => setActiveDropdown(index)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button
                      className={`flex items-center space-x-1 transition-all duration-300 font-semibold py-2 px-4 rounded-lg hover:text-[#dc2751] ${
                        isDropdownActive(item.dropdown)
                          ? "text-[#dc2751] bg-yellow"
                          : isScrolled
                          ? "text-black"
                          : "text-white"
                      }`}
                    >
                      <span>{item.name}</span>
                      <motion.div
                        animate={{ rotate: activeDropdown === index ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </motion.div>
                    </button>
                    <AnimatePresence>
                      {activeDropdown === index && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          transition={{ duration: 0.3 }}
                          className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-100 py-3"
                        >
                          {item.dropdown.map((dropItem, dropIndex) => (
                            <motion.div
                              key={dropIndex}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: dropIndex * 0.05 }}
                            >
                              <Link
                                to={dropItem.path}
                                className={`block px-6 py-3 transition-all duration-300 rounded-lg mx-2 hover:bg-yellow hover:text-[#dc2751] ${
                                  location.pathname === dropItem.path
                                    ? "bg-yellow text-[#dc2751]"
                                    : "text-black"
                                }`}
                              >
                                {dropItem.name}
                              </Link>
                            </motion.div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    to={item.path}
                    className={`transition-all duration-300 font-semibold relative py-2 px-4 rounded-lg hover:bg-yellow hover:text-[#dc2751] ${
                      location.pathname === item.path
                        ? "text-[#dc2751] bg-yellow"
                        : isScrolled
                        ? "text-black"
                        : "text-white"
                    }`}
                  >
                    {item.name}
                  </Link>
                )}
              </motion.div>
            ))}
          </nav>

          {/* Contact Button */}
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleWhatsApp}
            className={`hidden lg:flex items-center space-x-2 px-6 py-3 rounded-3xl transition-all duration-300 border-2
  ${
    isScrolled
      ? "bg-white hover:bg-white hover:text-black text-black border-black"
      : "bg-yellow text-white border-yellow"
  } 
  hover:bg-white hover:text-black`}
          >
            <MessageCircle className="w-4 h-4" />
            <span>Let's Talk</span>
          </motion.button>

          {/* Mobile Menu Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden transition-colors duration-300 p-2 ${
              isScrolled ? "text-black" : "text-white"
            }`}
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <X className="w-6 h-6" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Menu className="w-6 h-6" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:hidden bg-white border-t border-gray-100 rounded-b-lg shadow-lg"
            >
              <div className="py-6 space-y-2">
                {navItems.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {item.dropdown ? (
                      <div>
                        <button
                          onClick={() =>
                            setActiveDropdown(
                              activeDropdown === index ? null : index
                            )
                          }
                          className={`flex items-center justify-between w-full px-6 py-3 transition-colors duration-300 rounded-lg mx-2 hover:bg-yellow hover:text-[#dc2751] ${
                            isDropdownActive(item.dropdown)
                              ? "text-[#dc2751] bg-yellow"
                              : "text-black"
                          }`}
                        >
                          <span className="font-semibold">{item.name}</span>
                          <motion.div
                            animate={{
                              rotate: activeDropdown === index ? 180 : 0,
                            }}
                            transition={{ duration: 0.3 }}
                          >
                            <ChevronDown className="w-4 h-4" />
                          </motion.div>
                        </button>
                        <AnimatePresence>
                          {activeDropdown === index && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="pl-8 space-y-1 overflow-hidden"
                            >
                              {item.dropdown.map((dropItem, dropIndex) => (
                                <motion.div
                                  key={dropIndex}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: dropIndex * 0.05 }}
                                >
                                  <Link
                                    to={dropItem.path}
                                    onClick={() => setIsOpen(false)}
                                    className={`block px-6 py-2 transition-colors duration-300 rounded-lg hover:bg-yellow hover:text-[#dc2751] ${
                                      location.pathname === dropItem.path
                                        ? "text-[#dc2751] bg-yellow"
                                        : "text-gray-600"
                                    }`}
                                  >
                                    {dropItem.name}
                                  </Link>
                                </motion.div>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <Link
                        to={item.path}
                        onClick={() => setIsOpen(false)}
                        className={`block px-6 py-3 transition-colors duration-300 font-semibold rounded-lg mx-2 hover:bg-yellow hover:text-[#dc2751] ${
                          location.pathname === item.path
                            ? "text-[#dc2751] bg-yellow"
                            : "text-black"
                        }`}
                      >
                        {item.name}
                      </Link>
                    )}
                  </motion.div>
                ))}
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  onClick={handleWhatsApp}
                  className="flex items-center space-x-2 mx-6 mt-4 bg-yellow text-white px-6 py-3 rounded-lg hover:bg-white hover:text-yellow border-2 border-yellow transition-all duration-300"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Let's Talk</span>
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Header;

"use client";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import Button from "../UI/Button";

const Footer = () => {
  const handleWhatsApp = () => {
    const phoneNumber = "1234567890";
    const message = "Hi! I'm interested in your digital marketing services.";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");
  };

  const footerLinks = {
    company: [
      { name: "About Us", path: "/about" },
      { name: "Our Team", path: "/team" },
      { name: "Careers", path: "/careers" },
      { name: "Contact", path: "/contact" },
    ],
    services: [
      { name: "SEO Optimization", path: "/services" },
      { name: "Social Media Marketing", path: "/services" },
      { name: "PPC Advertising", path: "/services" },
      { name: "Web Development", path: "/services" },
    ],
    resources: [
      { name: "Blog", path: "/blogs" },
      { name: "Case Studies", path: "/works" },
      { name: "FAQs", path: "/faqs" },
      { name: "Events", path: "/events" },
    ],
  };

  return (
    <footer className=" text-white relative overflow-hidden">
      <div className="container mx-auto px-4 py-16 relative z-10">
        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-black rounded-lg p-8 mb-16 border border-white/20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4">
                Stay Updated with Digital Trends
              </h3>
              <p className="text-white/80 text-lg">
                Get the latest insights, tips, and strategies delivered to your
                inbox weekly.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-yellow transition-all duration-300"
              />
              <Button className="px-8 py-4 rounded-lg hover:bg-white hover:text-black  rounded-3xl">
                Subscribe
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            <Link to="/" className="inline-block">
              <motion.h3
                whileHover={{ scale: 1.05 }}
                className="text-4xl font-bold text-white"
              >
                DigitalPro
              </motion.h3>
            </Link>
            <p className="text-white/80 text-lg leading-relaxed max-w-md">
              We help businesses grow through innovative digital marketing
              strategies and cutting-edge solutions that drive real results.
            </p>

            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-white/80">
                <div className="w-10 h-10 bg-yellow rounded-lg flex items-center justify-center">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <span>+1 (234) 567-8900</span>
              </div>
              <div className="flex items-center space-x-3 text-white/80">
                <div className="w-10 h-10 bg-yellow rounded-lg flex items-center justify-center">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <span>info@digitalpro.com</span>
              </div>
              <div className="flex items-center space-x-3 text-white/80">
                <div className="w-10 h-10 bg-yellow rounded-lg flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <span>123 Business St, City, State 12345</span>
              </div>
            </div>

            <div className="flex space-x-4">
              {[
                { Icon: Facebook, href: "#" },
                { Icon: Twitter, href: "#" },
                { Icon: Instagram, href: "#" },
                { Icon: Linkedin, href: "#" },
              ].map(({ Icon, href }, index) => (
                <motion.a
                  key={index}
                  href={href}
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-yellow transition-all duration-300 border border-white/10"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          {Object.entries(footerLinks).map(
            ([category, links], categoryIndex) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: categoryIndex * 0.1, duration: 0.6 }}
                className="space-y-6"
              >
                <h4 className="text-xl font-bold text-white capitalize">
                  {category.replace("_", " ")}
                </h4>
                <ul className="space-y-3">
                  {links.map((link, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: categoryIndex * 0.1 + index * 0.05 }}
                    >
                      <Link
                        to={link.path}
                        className="text-white/70 hover:text-white transition-all duration-300 flex items-center group"
                      >
                        <ArrowRight className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transform -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                        <span className="group-hover:translate-x-1 transition-transform duration-300">
                          {link.name}
                        </span>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            )
          )}
        </div>

        {/* WhatsApp CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="bg-black rounded-lg p-8 border border-white/10">
            <h4 className="text-2xl font-bold mb-4">Ready to Get Started?</h4>
            <p className="text-white/80 mb-6">
              Let's discuss your project and see how we can help you grow.
            </p>
            <Button
              onClick={handleWhatsApp}
              className="px-8 py-4  group hover:bg-white hover:text-black  rounded-3xl"
            >
              <MessageCircle className="mr-2 w-5 h-5" />
              Start WhatsApp Chat
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-white/60 text-center md:text-left">
            © {new Date().getFullYear()} DigitalPro. All rights reserved. Made
            with ❤️ for your success.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link
              to="/privacy"
              className="text-white/60 hover:text-white transition-colors duration-300"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="text-white/60 hover:text-white transition-colors duration-300"
            >
              Terms of Service
            </Link>
            <Link
              to="/cookies"
              className="text-white/60 hover:text-white transition-colors duration-300"
            >
              Cookie Policy
            </Link>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;

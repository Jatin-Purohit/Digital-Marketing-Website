"use client";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Phone, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../UI/Button";

const LetsTalkSection = () => {
  const handleWhatsApp = () => {
    const phoneNumber = "1234567890";
    const message = "Hi! I'd like to discuss my project requirements.";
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
    <section className="bg-black py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="inline-block px-6 py-2 bg-white/20 text-white rounded-3xl text-sm font-semibold mb-6 border border-white/30"
          >
            Let's Work Together
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6"
          >
            Ready to <span className="text-white">Transform</span> Your
            Business?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Let's discuss how we can help you achieve your digital marketing
            goals and drive exceptional results for your business growth.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12"
          >
            <Button
              onClick={handleWhatsApp}
              variant="primary"
              size="lg"
              className="group hover:bg-white hover:text-black  rounded-3xl"
            >
              <MessageCircle className="mr-2 w-5 h-5" />
              WhatsApp Us
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>

            <Link to="/contact">
              <Button
                variant="secondary"
                size="lg"
                className="group hover:bg-white hover:text-black bg-[#dc2751] border-none rounded-3xl"
              >
                <Mail className="mr-2 w-5 h-5" />
                Contact Us
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>

          {/* Quick Contact Options */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
          >
            <motion.div
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white/10 rounded-3xl p-6 border border-white/20 cursor-pointer group "
              onClick={handleWhatsApp}
            >
              <div className="w-12 h-12 bg-yellow rounded-3xl group-hover:text-black flex items-center justify-center mx-auto mb-4 group-hover:bg-white group-hover:text-yellow transition-colors duration-300">
                <MessageCircle className="w-6 h-6" />
              </div>
              <h3 className="text-white font-semibold mb-2">WhatsApp</h3>
              <p className="text-white/70 text-sm">Instant messaging support</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white/10 rounded-3xl p-6 border border-white/20 cursor-pointer group"
              onClick={handleCall}
            >
              <div className="w-12 h-12 bg-yellow rounded-3xl group-hover:text-black flex items-center justify-center mx-auto mb-4 group-hover:bg-white group-hover:text-yellow transition-colors duration-300">
                <Phone className="w-6 h-6" />
              </div>
              <h3 className="text-white font-semibold mb-2">Call Us</h3>
              <p className="text-white/70 text-sm">Direct phone consultation</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white/10 rounded-3xl p-6 border border-white/20 cursor-pointer group"
              onClick={handleEmail}
            >
              <div className="w-12 h-12 bg-yellow rounded-3xl group-hover:text-black flex items-center justify-center mx-auto mb-4 group-hover:bg-white group-hover:text-yellow transition-colors duration-300">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="text-white font-semibold mb-2">Email</h3>
              <p className="text-white/70 text-sm">
                Detailed project discussion
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default LetsTalkSection;

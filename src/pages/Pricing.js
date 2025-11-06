"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, X, Star, MessageCircle, Phone } from "lucide-react";
import Card from "../components/UI/Card";
import Button from "../components/UI/Button";

const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState("monthly");

  const plans = [
    {
      name: "Starter",
      description:
        "Perfect for small businesses getting started with digital marketing",
      monthlyPrice: 499,
      yearlyPrice: 4990,
      popular: false,
      features: [
        "Basic SEO optimization",
        "Social media management (2 platforms)",
        "Monthly performance reports",
        "Email support",
        "Basic website analytics",
        "Content creation (4 posts/month)",
      ],
      notIncluded: [
        "PPC advertising",
        "Advanced analytics",
        "24/7 phone support",
        "Custom integrations",
      ],
    },
    {
      name: "Professional",
      description:
        "Ideal for growing businesses looking to scale their online presence",
      monthlyPrice: 999,
      yearlyPrice: 9990,
      popular: true,
      features: [
        "Advanced SEO optimization",
        "Social media management (4 platforms)",
        "PPC campaign management",
        "Bi-weekly performance reports",
        "Priority email & phone support",
        "Advanced website analytics",
        "Content creation (8 posts/month)",
        "Monthly strategy calls",
        "Competitor analysis",
      ],
      notIncluded: ["Custom integrations", "Dedicated account manager"],
    },
    {
      name: "Enterprise",
      description:
        "Comprehensive solution for large businesses and enterprises",
      monthlyPrice: 1999,
      yearlyPrice: 19990,
      popular: false,
      features: [
        "Full-service SEO optimization",
        "Social media management (all platforms)",
        "Advanced PPC campaign management",
        "Weekly performance reports",
        "24/7 priority support",
        "Custom analytics dashboard",
        "Unlimited content creation",
        "Weekly strategy calls",
        "Dedicated account manager",
        "Custom integrations",
        "Advanced automation",
        "Multi-location support",
      ],
      notIncluded: [],
    },
  ];

  const addOns = [
    {
      name: "Website Development",
      description: "Custom website design and development",
      price: "Starting at $2,999",
    },
    {
      name: "E-commerce Setup",
      description: "Complete online store setup and optimization",
      price: "Starting at $4,999",
    },
    {
      name: "Branding Package",
      description: "Logo design, brand guidelines, and marketing materials",
      price: "Starting at $1,499",
    },
    {
      name: "Video Marketing",
      description: "Professional video content creation and marketing",
      price: "Starting at $999/month",
    },
  ];

  const faqs = [
    {
      question: "Can I change my plan anytime?",
      answer:
        "Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.",
    },
    {
      question: "Is there a setup fee?",
      answer:
        "No, there are no setup fees for any of our plans. We'll get you started immediately after signup.",
    },
    {
      question: "What if I'm not satisfied?",
      answer:
        "We offer a 30-day money-back guarantee. If you're not completely satisfied, we'll refund your payment.",
    },
    {
      question: "Do you offer custom packages?",
      answer:
        "Yes, we can create custom packages tailored to your specific needs. Contact us to discuss your requirements.",
    },
  ];

  const handleWhatsApp = (planName) => {
    const phoneNumber = "1234567890";
    const message = `Hi! I'm interested in the ${planName} plan. Can you provide more details and help me get started?`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");
  };

  const handleCall = () => {
    window.location.href = "tel:+1234567890";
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
            Simple, Transparent Pricing
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-xl md:text-2xl max-w-3xl mx-auto mb-8 text-gray-300"
          >
            Choose the perfect plan for your business. No hidden fees, no
            surprises.
          </motion.p>

          {/* Billing Toggle */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="inline-flex items-center bg-white/20 rounded-lg p-1"
          >
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-6 py-2 rounded-lg transition-colors duration-300 ${
                billingCycle === "monthly"
                  ? "bg-white text-black"
                  : "text-white"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className={`px-6 py-2 rounded-lg transition-colors duration-300 ${
                billingCycle === "yearly" ? "bg-white text-black" : "text-white"
              }`}
            >
              Yearly (Save 17%)
            </button>
          </motion.div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card
                  className={`p-8 h-full relative ${
                    plan.popular ? "border-2 border-yellow" : ""
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <span className="bg-yellow text-white px-4 py-1 rounded-lg text-sm font-semibold">
                        Most Popular
                      </span>
                    </div>
                  )}

                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold mb-2 text-black">
                      {plan.name}
                    </h3>
                    <p className="text-gray-600 mb-6">{plan.description}</p>
                    <div className="mb-6">
                      <span className="text-4xl font-bold text-black">
                        $
                        {billingCycle === "monthly"
                          ? plan.monthlyPrice
                          : Math.floor(plan.yearlyPrice / 12)}
                      </span>
                      <span className="text-gray-600">/month</span>
                      {billingCycle === "yearly" && (
                        <div className="text-sm text-green-600 font-semibold">
                          Save ${plan.monthlyPrice * 12 - plan.yearlyPrice}{" "}
                          annually
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start">
                        <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                    {plan.notIncluded.map((feature, featureIndex) => (
                      <div
                        key={featureIndex}
                        className="flex items-start opacity-50"
                      >
                        <X className="w-5 h-5 text-gray-400 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-500">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-3">
                    <Button
                      onClick={() => handleWhatsApp(plan.name)}
                      className="w-full"
                      variant={plan.popular ? "primary" : "secondary"}
                    >
                      <MessageCircle className="mr-2 w-4 h-4" />
                      Get Started via WhatsApp
                    </Button>
                    <Button
                      onClick={handleCall}
                      variant="outline"
                      className="w-full"
                    >
                      <Phone className="mr-2 w-4 h-4" />
                      Call to Discuss
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4 text-white">
              Add-On Services
            </h2>
            <p className="text-xl text-gray-300">
              Enhance your plan with additional services
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {addOns.map((addon, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 text-center h-full">
                  <h3 className="text-lg font-semibold mb-3 text-black">
                    {addon.name}
                  </h3>
                  <p className="text-gray-600 mb-4 text-sm">
                    {addon.description}
                  </p>
                  <p className="text-yellow font-bold">{addon.price}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4 text-black">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600">
              Real results from real businesses
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                company: "TechStart Inc.",
                plan: "Professional",
                text: "The Professional plan was perfect for our growing startup. ROI increased by 300% in 6 months!",
                rating: 5,
              },
              {
                name: "Michael Chen",
                company: "E-commerce Plus",
                plan: "Enterprise",
                text: "Enterprise plan gave us everything we needed to scale. Dedicated support is amazing!",
                rating: 5,
              },
              {
                name: "Emily Davis",
                company: "Local Business",
                plan: "Starter",
                text: "Started with the Starter plan and saw immediate results. Great value for money!",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 text-yellow-400 fill-current"
                      />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4 italic">
                    "{testimonial.text}"
                  </p>
                  <div>
                    <div className="font-semibold text-black">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-500">
                      {testimonial.company}
                    </div>
                    <div className="text-sm text-yellow font-medium">
                      {testimonial.plan} Plan
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4 text-white">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-300">
              Got questions? We've got answers.
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6">
                  <h3 className="text-lg font-semibold mb-3 text-black">
                    {faq.question}
                  </h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4 text-center  ">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6 text-white">
              Ready to Get Started?
            </h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto text-gray-300">
              Choose your plan and start growing your business today. No
              contracts, cancel anytime.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => handleWhatsApp("a plan")}
                variant="primary"
                size="lg"
              >
                <MessageCircle className="mr-2 w-5 h-5" />
                Discuss Plans on WhatsApp
              </Button>
              <Button onClick={handleCall} variant="secondary" size="lg">
                <Phone className="mr-2 w-5 h-5" />
                Call for Custom Quote
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Pricing;

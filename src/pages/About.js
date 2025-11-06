"use client";

import { motion } from "framer-motion";
import {
  Users,
  Award,
  Target,
  Heart,
  MessageCircle,
  Lightbulb,
  Shield,
  Zap,
} from "lucide-react";
import Card from "../components/UI/Card";
import Button from "../components/UI/Button";

const About = () => {
  const stats = [
    { icon: Users, number: "50+", label: "Team Members" },
    { icon: Award, number: "500+", label: "Projects Completed" },
    { icon: Target, number: "200+", label: "Happy Clients" },
    { icon: Heart, number: "5+", label: "Years Experience" },
  ];

  const values = [
    {
      icon: Lightbulb,
      title: "Innovation",
      description:
        "We stay ahead of digital trends and continuously innovate to deliver cutting-edge solutions.",
    },
    {
      icon: Shield,
      title: "Integrity",
      description:
        "We build trust through transparency, honesty, and ethical business practices.",
    },
    {
      icon: Zap,
      title: "Excellence",
      description:
        "We strive for excellence in everything we do, delivering exceptional results for our clients.",
    },
    {
      icon: Heart,
      title: "Passion",
      description:
        "We're passionate about helping businesses succeed and grow in the digital landscape.",
    },
  ];

  const timeline = [
    {
      year: "2019",
      title: "Company Founded",
      description:
        "Started as a small digital marketing agency with a vision to help businesses thrive online.",
    },
    {
      year: "2020",
      title: "Team Expansion",
      description:
        "Grew our team to 15+ specialists and expanded our service offerings.",
    },
    {
      year: "2021",
      title: "100+ Clients",
      description:
        "Reached the milestone of serving over 100 satisfied clients across various industries.",
    },
    {
      year: "2022",
      title: "Award Recognition",
      description:
        "Received 'Best Digital Marketing Agency' award from the local business association.",
    },
    {
      year: "2023",
      title: "Global Reach",
      description:
        "Expanded our services globally, now serving clients across 15+ countries.",
    },
  ];

  const team = [
    {
      name: "John Smith",
      position: "CEO & Founder",
      image: "/placeholder.svg?height=300&width=300",
      bio: "10+ years of experience in digital marketing and business strategy.",
    },
    {
      name: "Sarah Johnson",
      position: "Head of Marketing",
      image: "/placeholder.svg?height=300&width=300",
      bio: "Expert in social media marketing and content strategy with 8+ years experience.",
    },
    {
      name: "Mike Chen",
      position: "Technical Director",
      image: "/placeholder.svg?height=300&width=300",
      bio: "Full-stack developer and SEO specialist with expertise in web technologies.",
    },
    {
      name: "Emily Davis",
      position: "Creative Director",
      image: "/placeholder.svg?height=300&width=300",
      bio: "Award-winning designer with a passion for creating compelling brand experiences.",
    },
  ];

  const handleWhatsApp = () => {
    const phoneNumber = "1234567890";
    const message =
      "Hi! I'd like to learn more about your company and how you can help my business grow.";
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
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">
                About DigitalPro
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-gray-300">
                We're a passionate team of digital marketing experts dedicated
                to helping businesses succeed in the digital world.
              </p>
              <Button
                onClick={handleWhatsApp}
                size="lg"
                className="text-black bg-black/30 hover:bg-white hover:text-black  rounded-3xl"
              >
                <MessageCircle className="mr-2 w-5 h-5 " />
                Let's Talk
              </Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <img
                src="/placeholder.svg?height=400&width=600"
                alt="About Us"
                className="w-full rounded-lg shadow-lg"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-black text-white rounded-3xl mb-4">
                  <stat.icon className="w-8 h-8" />
                </div>
                <div className="text-3xl font-bold text-black mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 ">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="p-8 rounded-3xl">
              <h2 className="text-3xl font-bold mb-6 text-black">
                Our Mission
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                To empower businesses of all sizes to achieve their full
                potential in the digital landscape through innovative marketing
                strategies, cutting-edge technology, and exceptional service. We
                believe every business deserves to succeed online, and we're
                here to make that happen.
              </p>
            </Card>
            <Card className="p-8 rounded-3xl">
              <h2 className="text-3xl font-bold mb-6 text-black">Our Vision</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                To be the leading digital marketing agency that transforms how
                businesses connect with their customers online. We envision a
                future where every business, regardless of size, has access to
                world-class digital marketing solutions that drive real,
                measurable results.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4 text-black">Our Values</h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-8 text-center h-full rounded-3xl">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-black text-white rounded-3xl mb-6">
                    <value.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-black">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 ">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4 text-white">Our Journey</h2>
            <p className="text-xl text-gray-300">
              Key milestones in our company's growth
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="mb-12"
              >
                <Card className="p-6 rounded-3xl">
                  <div className="flex items-center mb-4">
                    <div className="bg-yellow text-black px-4 py-2 rounded-lg font-bold mr-4">
                      {item.year}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-gray-600">{item.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4 text-black">
              Meet Our Leadership
            </h2>
            <p className="text-xl text-gray-600">
              The experts behind our success
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden rounded-3xl">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2 text-black">
                      {member.name}
                    </h3>
                    <p className="text-yellow font-medium mb-3">
                      {member.position}
                    </p>
                    <p className="text-gray-600 text-sm">{member.bio}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6 text-white">
              Ready to Work With Us?
            </h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto text-gray-300">
              Let's discuss how our team can help transform your digital
              presence and drive real results for your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={handleWhatsApp}
                size="lg"
                className="rounded-3xl  bg-black  hover:bg-white hover:text-black"
              >
                <MessageCircle className="mr-2 w-5 h-5" />
                Start Conversation
              </Button>
              <Button size="lg" className="rounded-3xl hover:text-black">
                View Our Work
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default About;

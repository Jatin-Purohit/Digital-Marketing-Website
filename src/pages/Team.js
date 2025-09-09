"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Linkedin,
  Twitter,
  Instagram,
  Mail,
  MessageCircle,
  Users,
  Award,
  Heart,
} from "lucide-react";
import Card from "../components/UI/Card";
import Button from "../components/UI/Button";

const Team = () => {
  const [selectedDepartment, setSelectedDepartment] = useState("All");

  const departments = [
    "All",
    "Leadership",
    "Marketing",
    "Development",
    "Design",
    "Analytics",
  ];

  const teamMembers = [
    {
      id: 1,
      name: "John Smith",
      position: "CEO & Founder",
      department: "Leadership",
      image: "/placeholder.svg?height=400&width=400",
      bio: "John has over 15 years of experience in digital marketing and has helped hundreds of businesses grow online. He's passionate about innovation and building lasting client relationships.",
      expertise: [
        "Business Strategy",
        "Digital Marketing",
        "Team Leadership",
        "Client Relations",
      ],
      experience: "15+ years",
      education: "MBA in Marketing, Harvard Business School",
      social: {
        linkedin: "https://linkedin.com/in/johnsmith",
        twitter: "https://twitter.com/johnsmith",
        email: "john@digitalpro.com",
      },
      achievements: [
        "Forbes 30 Under 30",
        "Digital Marketing Excellence Award",
        "Entrepreneur of the Year 2022",
      ],
    },
    {
      id: 2,
      name: "Sarah Johnson",
      position: "Head of Marketing",
      department: "Marketing",
      image: "/placeholder.svg?height=400&width=400",
      bio: "Sarah is a creative marketing strategist with expertise in social media, content marketing, and brand development. She's helped brands increase their online presence by 400%.",
      expertise: [
        "Social Media Marketing",
        "Content Strategy",
        "Brand Development",
        "Influencer Marketing",
      ],
      experience: "10+ years",
      education: "MS in Digital Marketing, NYU",
      social: {
        linkedin: "https://linkedin.com/in/sarahjohnson",
        instagram: "https://instagram.com/sarahjohnson",
        email: "sarah@digitalpro.com",
      },
      achievements: [
        "Social Media Marketer of the Year",
        "Content Marketing Excellence Award",
      ],
    },
    {
      id: 3,
      name: "Mike Chen",
      position: "Technical Director",
      department: "Development",
      image: "/placeholder.svg?height=400&width=400",
      bio: "Mike is a full-stack developer and SEO specialist who combines technical expertise with marketing knowledge to create high-performing websites and applications.",
      expertise: [
        "Web Development",
        "SEO",
        "Technical Optimization",
        "Database Management",
      ],
      experience: "12+ years",
      education: "BS in Computer Science, MIT",
      social: {
        linkedin: "https://linkedin.com/in/mikechen",
        twitter: "https://twitter.com/mikechen",
        email: "mike@digitalpro.com",
      },
      achievements: [
        "Google Developer Expert",
        "AWS Certified Solutions Architect",
      ],
    },
    {
      id: 4,
      name: "Emily Davis",
      position: "Creative Director",
      department: "Design",
      image: "/placeholder.svg?height=400&width=400",
      bio: "Emily is an award-winning designer with a passion for creating compelling visual experiences that drive engagement and conversions.",
      expertise: [
        "UI/UX Design",
        "Brand Identity",
        "Visual Design",
        "Creative Strategy",
      ],
      experience: "8+ years",
      education: "BFA in Graphic Design, RISD",
      social: {
        linkedin: "https://linkedin.com/in/emilydavis",
        instagram: "https://instagram.com/emilydavis",
        email: "emily@digitalpro.com",
      },
      achievements: [
        "Design Excellence Award",
        "Webby Award Winner",
        "Adobe Certified Expert",
      ],
    },
    {
      id: 5,
      name: "David Wilson",
      position: "PPC Specialist",
      department: "Marketing",
      image: "/placeholder.svg?height=400&width=400",
      bio: "David is a certified Google Ads expert who has managed over $2M in ad spend and consistently delivers exceptional ROI for clients.",
      expertise: [
        "Google Ads",
        "Facebook Ads",
        "PPC Strategy",
        "Conversion Optimization",
      ],
      experience: "7+ years",
      education: "BS in Marketing, UCLA",
      social: {
        linkedin: "https://linkedin.com/in/davidwilson",
        twitter: "https://twitter.com/davidwilson",
        email: "david@digitalpro.com",
      },
      achievements: [
        "Google Ads Certified",
        "Facebook Marketing Partner",
        "PPC Expert of the Year",
      ],
    },
    {
      id: 6,
      name: "Lisa Rodriguez",
      position: "Analytics Manager",
      department: "Analytics",
      image: "/placeholder.svg?height=400&width=400",
      bio: "Lisa specializes in data analysis and performance tracking, helping clients understand their metrics and optimize their marketing strategies.",
      expertise: [
        "Google Analytics",
        "Data Analysis",
        "Performance Tracking",
        "Reporting",
      ],
      experience: "6+ years",
      education: "MS in Data Science, Stanford",
      social: {
        linkedin: "https://linkedin.com/in/lisarodriguez",
        email: "lisa@digitalpro.com",
      },
      achievements: [
        "Google Analytics Certified",
        "Data Science Excellence Award",
      ],
    },
    {
      id: 7,
      name: "Alex Thompson",
      position: "Content Manager",
      department: "Marketing",
      image: "/placeholder.svg?height=400&width=400",
      bio: "Alex creates compelling content that engages audiences and drives conversions. He's an expert in storytelling and content strategy.",
      expertise: [
        "Content Writing",
        "SEO Content",
        "Storytelling",
        "Content Strategy",
      ],
      experience: "5+ years",
      education: "BA in English Literature, Columbia",
      social: {
        linkedin: "https://linkedin.com/in/alexthompson",
        twitter: "https://twitter.com/alexthompson",
        email: "alex@digitalpro.com",
      },
      achievements: [
        "Content Marketing Award",
        "SEO Content Specialist Certification",
      ],
    },
    {
      id: 8,
      name: "Jessica Kim",
      position: "UI/UX Designer",
      department: "Design",
      image: "/placeholder.svg?height=400&width=400",
      bio: "Jessica creates user-centered designs that not only look beautiful but also provide exceptional user experiences and drive conversions.",
      expertise: ["UI Design", "UX Research", "Prototyping", "User Testing"],
      experience: "4+ years",
      education: "MS in HCI, Carnegie Mellon",
      social: {
        linkedin: "https://linkedin.com/in/jessicakim",
        instagram: "https://instagram.com/jessicakim",
        email: "jessica@digitalpro.com",
      },
      achievements: ["UX Design Excellence Award", "Adobe Certified Expert"],
    },
  ];

  const stats = [
    { icon: Users, number: "50+", label: "Team Members" },
    { icon: Award, number: "100+", label: "Certifications" },
    { icon: Heart, number: "500+", label: "Happy Clients" },
  ];

  const filteredMembers = teamMembers.filter((member) => {
    return (
      selectedDepartment === "All" || member.department === selectedDepartment
    );
  });

  const handleWhatsApp = (memberName) => {
    const phoneNumber = "1234567890";
    const message = `Hi! I'd like to connect with ${memberName} regarding your services. Can you help me get in touch?`;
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
            Meet Our Team
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-xl md:text-2xl max-w-3xl mx-auto"
          >
            The talented professionals behind your digital marketing success
          </motion.p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-violet-600 text-white rounded-full mb-4">
                  <stat.icon className="w-8 h-8" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Department Filter */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {departments.map((department) => (
              <button
                key={department}
                onClick={() => setSelectedDepartment(department)}
                className={`px-6 py-2 rounded-full transition-colors duration-300 ${
                  selectedDepartment === department
                    ? "bg-violet-600 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-violet-100 hover:text-violet-600"
                }`}
              >
                {department}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="pb-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="team-card overflow-hidden h-full">
                  <div className="relative">
                    <img
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      className="w-full h-64 object-cover"
                    />
                    <div className="team-social">
                      <div className="flex justify-center space-x-4 mb-4">
                        {member.social.linkedin && (
                          <a
                            href={member.social.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white hover:text-violet-200 transition-colors duration-300"
                          >
                            <Linkedin className="w-5 h-5" />
                          </a>
                        )}
                        {member.social.twitter && (
                          <a
                            href={member.social.twitter}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white hover:text-violet-200 transition-colors duration-300"
                          >
                            <Twitter className="w-5 h-5" />
                          </a>
                        )}
                        {member.social.instagram && (
                          <a
                            href={member.social.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white hover:text-violet-200 transition-colors duration-300"
                          >
                            <Instagram className="w-5 h-5" />
                          </a>
                        )}
                        <a
                          href={`mailto:${member.social.email}`}
                          className="text-white hover:text-violet-200 transition-colors duration-300"
                        >
                          <Mail className="w-5 h-5" />
                        </a>
                      </div>
                      <Button
                        onClick={() => handleWhatsApp(member.name)}
                        size="sm"
                        className="w-full bg-white text-violet-600 hover:bg-gray-100"
                      >
                        <MessageCircle className="mr-2 w-4 h-4" />
                        Connect
                      </Button>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-1">
                      {member.name}
                    </h3>
                    <p className="text-violet-600 font-medium mb-3">
                      {member.position}
                    </p>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                      {member.bio}
                    </p>

                    <div className="space-y-3">
                      <div>
                        <h4 className="font-semibold text-sm mb-1">
                          Expertise
                        </h4>
                        <div className="flex flex-wrap gap-1">
                          {member.expertise
                            .slice(0, 2)
                            .map((skill, skillIndex) => (
                              <span
                                key={skillIndex}
                                className="bg-violet-100 text-violet-600 px-2 py-1 rounded text-xs"
                              >
                                {skill}
                              </span>
                            ))}
                          {member.expertise.length > 2 && (
                            <span className="text-xs text-gray-500">
                              +{member.expertise.length - 2} more
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex justify-between text-sm text-gray-500">
                        <span>{member.experience}</span>
                        <span>{member.department}</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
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
            <h2 className="text-4xl font-bold mb-6">
              Want to Work With Our Team?
            </h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Our experts are ready to help you achieve your digital marketing
              goals. Let's start the conversation.
            </p>
            <Button
              onClick={() => handleWhatsApp("your team")}
              variant="secondary"
              size="lg"
            >
              <MessageCircle className="mr-2 w-5 h-5" />
              Connect With Our Team
            </Button>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Team;

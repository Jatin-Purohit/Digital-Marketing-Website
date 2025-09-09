"use client";

import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Calendar,
  User,
  Clock,
  ArrowLeft,
  MessageCircle,
  Facebook,
  Twitter,
  Linkedin,
} from "lucide-react";
import Card from "../components/UI/Card";
import Button from "../components/UI/Button";

const BlogDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  // This would typically come from an API or CMS
  const blogPosts = {
    "seo-trends-2024": {
      id: 1,
      title: "10 SEO Trends That Will Dominate 2024",
      slug: "seo-trends-2024",
      category: "SEO",
      excerpt:
        "Discover the latest SEO trends and strategies that will help your website rank higher in search results this year.",
      content: `
        <p>Search Engine Optimization continues to evolve rapidly, and staying ahead of the curve is crucial for digital marketing success. As we move through 2024, several key trends are shaping the SEO landscape.</p>
        
        <h2>1. AI-Powered Content Optimization</h2>
        <p>Artificial Intelligence is revolutionizing how we approach content creation and optimization. Tools powered by AI can now analyze search intent more effectively and help create content that truly resonates with both users and search engines.</p>
        
        <h2>2. Core Web Vitals and Page Experience</h2>
        <p>Google's emphasis on user experience continues to grow stronger. Core Web Vitals - including Largest Contentful Paint (LCP), First Input Delay (FID), and Cumulative Layout Shift (CLS) - remain critical ranking factors.</p>
        
        <h2>3. Voice Search Optimization</h2>
        <p>With the increasing popularity of voice assistants, optimizing for voice search has become essential. This means focusing on natural language patterns and long-tail keywords.</p>
        
        <h2>4. E-A-T (Expertise, Authoritativeness, Trustworthiness)</h2>
        <p>Google's focus on E-A-T continues to intensify, especially for YMYL (Your Money or Your Life) content. Building authority and trust through quality content and credible authorship is more important than ever.</p>
        
        <h2>5. Mobile-First Indexing</h2>
        <p>Mobile-first indexing is now the standard. Ensuring your website provides an excellent mobile experience is no longer optional - it's essential for SEO success.</p>
        
        <h2>Conclusion</h2>
        <p>Staying ahead in SEO requires continuous learning and adaptation. By focusing on these key trends and maintaining a user-first approach, businesses can achieve sustainable search engine success in 2024 and beyond.</p>
      `,
      image: "/placeholder.svg?height=400&width=800",
      author: "Mike Chen",
      authorImage: "/placeholder.svg?height=60&width=60",
      authorBio:
        "Mike is our Technical Director with over 12 years of experience in SEO and web development. He's a Google-certified expert who has helped hundreds of websites achieve top rankings.",
      date: "2024-01-15",
      readTime: "8 min read",
      tags: ["SEO", "Google", "Rankings", "Algorithm"],
      featured: true,
    },
    // Add more blog posts here...
  };

  useEffect(() => {
    const postData = blogPosts[id];
    setPost(postData);
  }, [id]);

  const relatedPosts = [
    {
      id: 2,
      title: "Local SEO Checklist for 2024",
      slug: "local-seo-checklist-2024",
      image: "/placeholder.svg?height=200&width=300",
      date: "2024-01-01",
      readTime: "5 min read",
    },
    {
      id: 3,
      title: "Technical SEO Best Practices",
      slug: "technical-seo-best-practices",
      image: "/placeholder.svg?height=200&width=300",
      date: "2023-12-20",
      readTime: "10 min read",
    },
    {
      id: 4,
      title: "Content Marketing and SEO Integration",
      slug: "content-marketing-seo-integration",
      image: "/placeholder.svg?height=200&width=300",
      date: "2023-12-15",
      readTime: "7 min read",
    },
  ];

  const handleWhatsApp = () => {
    const phoneNumber = "1234567890";
    const message = `Hi! I just read your article "${post?.title}" and I'm interested in learning more about your SEO services.`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");
  };

  const handleShare = (platform) => {
    const url = window.location.href;
    const title = post?.title;

    let shareUrl = "";
    switch (platform) {
      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
          url
        )}`;
        break;
      case "twitter":
        shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(
          url
        )}&text=${encodeURIComponent(title)}`;
        break;
      case "linkedin":
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
          url
        )}`;
        break;
      default:
        return;
    }

    window.open(shareUrl, "_blank", "width=600,height=400");
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (!post) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Article Not Found</h2>
          <p className="text-gray-600 mb-6">
            The article you're looking for doesn't exist.
          </p>
          <Link to="/blogs">
            <Button>
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back to Blog
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-16 lg:pt-20"
    >
      {/* Breadcrumb */}
      <section className="py-8 bg-gray-50">
        <div className="container mx-auto px-4">
          <Link
            to="/blogs"
            className="inline-flex items-center text-violet-600 hover:text-violet-700 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Link>
          <nav className="text-sm text-gray-600">
            <Link to="/" className="hover:text-violet-600">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link to="/blogs" className="hover:text-violet-600">
              Blog
            </Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">{post.title}</span>
          </nav>
        </div>
      </section>

      {/* Article Header */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="mb-6">
                <span className="bg-violet-100 text-violet-600 px-3 py-1 rounded-full text-sm font-semibold">
                  {post.category}
                </span>
              </div>

              <h1 className="text-3xl md:text-5xl font-bold mb-6">
                {post.title}
              </h1>

              <div className="flex flex-wrap items-center gap-6 mb-8 text-gray-600">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  {formatDate(post.date)}
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-2" />
                  {post.readTime}
                </div>
                <div className="flex items-center">
                  <User className="w-4 h-4 mr-2" />
                  {post.author}
                </div>
              </div>

              {/* Share Buttons */}
              <div className="flex items-center gap-4 mb-8">
                <span className="text-gray-600">Share:</span>
                <button
                  onClick={() => handleShare("facebook")}
                  className="text-blue-600 hover:text-blue-700 transition-colors duration-300"
                >
                  <Facebook className="w-5 h-5" />
                </button>
                <button
                  onClick={() => handleShare("twitter")}
                  className="text-blue-400 hover:text-blue-500 transition-colors duration-300"
                >
                  <Twitter className="w-5 h-5" />
                </button>
                <button
                  onClick={() => handleShare("linkedin")}
                  className="text-blue-700 hover:text-blue-800 transition-colors duration-300"
                >
                  <Linkedin className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="pb-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.img
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              src={post.image || "/placeholder.svg"}
              alt={post.title}
              className="w-full h-64 md:h-96 object-cover rounded-lg shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="pb-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
              {/* Main Content */}
              <div className="lg:col-span-3">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.8 }}
                  className="prose prose-lg max-w-none"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                />

                {/* Tags */}
                <div className="mt-12 pt-8 border-t border-gray-200">
                  <h3 className="text-lg font-semibold mb-4">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm hover:bg-violet-100 hover:text-violet-600 transition-colors duration-300 cursor-pointer"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <div className="sticky top-24 space-y-8">
                  {/* Author Info */}
                  <Card className="p-6">
                    <div className="text-center">
                      <img
                        src={post.authorImage || "/placeholder.svg"}
                        alt={post.author}
                        className="w-16 h-16 rounded-full mx-auto mb-4"
                      />
                      <h3 className="font-semibold mb-2">{post.author}</h3>
                      <p className="text-gray-600 text-sm mb-4">
                        {post.authorBio}
                      </p>
                      <Button
                        onClick={handleWhatsApp}
                        size="sm"
                        className="w-full"
                      >
                        <MessageCircle className="mr-2 w-4 h-4" />
                        Connect
                      </Button>
                    </div>
                  </Card>

                  {/* Table of Contents */}
                  <Card className="p-6">
                    <h3 className="font-semibold mb-4">Table of Contents</h3>
                    <ul className="space-y-2 text-sm">
                      <li>
                        <a
                          href="#ai-content"
                          className="text-violet-600 hover:text-violet-700"
                        >
                          AI-Powered Content
                        </a>
                      </li>
                      <li>
                        <a
                          href="#core-web-vitals"
                          className="text-violet-600 hover:text-violet-700"
                        >
                          Core Web Vitals
                        </a>
                      </li>
                      <li>
                        <a
                          href="#voice-search"
                          className="text-violet-600 hover:text-violet-700"
                        >
                          Voice Search
                        </a>
                      </li>
                      <li>
                        <a
                          href="#eat"
                          className="text-violet-600 hover:text-violet-700"
                        >
                          E-A-T
                        </a>
                      </li>
                      <li>
                        <a
                          href="#mobile-first"
                          className="text-violet-600 hover:text-violet-700"
                        >
                          Mobile-First
                        </a>
                      </li>
                    </ul>
                  </Card>

                  {/* CTA */}
                  <Card className="p-6 bg-gradient-to-br from-violet-50 to-purple-50">
                    <h3 className="font-semibold mb-2">Need SEO Help?</h3>
                    <p className="text-gray-600 text-sm mb-4">
                      Let our experts implement these strategies for your
                      business.
                    </p>
                    <Button
                      onClick={handleWhatsApp}
                      size="sm"
                      className="w-full"
                    >
                      Get Expert Help
                    </Button>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold mb-4">Related Articles</h2>
              <p className="text-xl text-gray-600">
                Continue reading with these related posts
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedPosts.map((relatedPost, index) => (
                <motion.div
                  key={relatedPost.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="overflow-hidden h-full hover:shadow-lg transition-shadow duration-300">
                    <img
                      src={relatedPost.image || "/placeholder.svg"}
                      alt={relatedPost.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-6">
                      <h3 className="font-semibold mb-3 hover:text-violet-600 transition-colors duration-300">
                        <Link to={`/blogs/${relatedPost.slug}`}>
                          {relatedPost.title}
                        </Link>
                      </h3>
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span>{formatDate(relatedPost.date)}</span>
                        <span>{relatedPost.readTime}</span>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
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
              Ready to Boost Your SEO?
            </h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Let our SEO experts help you implement these strategies and
              achieve better rankings.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={handleWhatsApp} variant="secondary" size="lg">
                <MessageCircle className="mr-2 w-5 h-5" />
                Get SEO Consultation
              </Button>
              <Link to="/services">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white text-white hover:bg-white hover:text-violet-600 bg-transparent"
                >
                  View SEO Services
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default BlogDetail;

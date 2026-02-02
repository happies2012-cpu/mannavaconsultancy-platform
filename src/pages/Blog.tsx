import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Calendar, Clock, User, ArrowRight, Search, Tag } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const Blog = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const featuredPost = {
    title: "Complete Guide to Canada Express Entry 2024",
    excerpt: "Everything you need to know about the Express Entry system, including CRS scores, eligibility requirements, and tips to maximize your points.",
    image: "🇨🇦",
    category: "Immigration",
    date: "Jan 15, 2024",
    readTime: "12 min read",
    author: "Rajesh Mannava"
  };

  const blogPosts = [
    {
      id: 1,
      title: "Top 10 Universities for Indian Students in UK",
      excerpt: "Discover the best UK universities welcoming Indian students with scholarships and career opportunities.",
      image: "🎓",
      category: "Study Abroad",
      date: "Jan 12, 2024",
      readTime: "8 min read",
      author: "Priya Sharma"
    },
    {
      id: 2,
      title: "H1-B Visa Changes in 2024: What You Need to Know",
      excerpt: "Important updates to the H1-B visa program and how they affect Indian IT professionals.",
      image: "💼",
      category: "Work Visa",
      date: "Jan 10, 2024",
      readTime: "6 min read",
      author: "Vikram Reddy"
    },
    {
      id: 3,
      title: "Schengen Visa Application: Common Mistakes to Avoid",
      excerpt: "Learn from others' mistakes and increase your chances of Schengen visa approval.",
      image: "🇪🇺",
      category: "Tourism",
      date: "Jan 8, 2024",
      readTime: "5 min read",
      author: "Anita Desai"
    },
    {
      id: 4,
      title: "Australia PR Points Calculator: Maximize Your Score",
      excerpt: "Detailed breakdown of the Australian skilled migration points system and how to improve your score.",
      image: "🦘",
      category: "Immigration",
      date: "Jan 5, 2024",
      readTime: "10 min read",
      author: "Mohammed Ali"
    },
    {
      id: 5,
      title: "IELTS vs TOEFL: Which English Test Should You Take?",
      excerpt: "A comprehensive comparison to help you choose the right English proficiency test.",
      image: "📝",
      category: "Study Abroad",
      date: "Jan 3, 2024",
      readTime: "7 min read",
      author: "Deepa Joshi"
    },
    {
      id: 6,
      title: "Document Attestation: Complete Process Guide",
      excerpt: "Step-by-step guide to getting your documents attested for international use.",
      image: "📋",
      category: "Documents",
      date: "Jan 1, 2024",
      readTime: "6 min read",
      author: "Lakshmi Nair"
    },
  ];

  const categories = ["All", "Immigration", "Study Abroad", "Work Visa", "Tourism", "Documents"];

  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <Badge className="bg-white/20 text-white mb-4">Blog</Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Visa & Immigration Insights</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Stay updated with the latest news, tips, and guides on visas, immigration, and international travel.
          </p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-12 bg-secondary/50">
        <div className="container mx-auto px-4">
          <Card className="overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="bg-gradient-accent p-12 flex items-center justify-center">
                <span className="text-9xl">{featuredPost.image}</span>
              </div>
              <div className="p-8 flex flex-col justify-center">
                <Badge className="w-fit mb-4">{featuredPost.category}</Badge>
                <h2 className="text-2xl md:text-3xl font-bold mb-4">{featuredPost.title}</h2>
                <p className="text-muted-foreground mb-6">{featuredPost.excerpt}</p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                  <span className="flex items-center gap-1">
                    <User className="h-4 w-4" /> {featuredPost.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" /> {featuredPost.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" /> {featuredPost.readTime}
                  </span>
                </div>
                <Link to="/blog/canada-express-entry-2024">
                  <Button className="w-fit">
                    Read Article <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search articles..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <Card key={post.id} className="hover:shadow-card transition-all group">
                <CardHeader>
                  <div className="text-6xl text-center mb-4">{post.image}</div>
                  <Badge variant="secondary" className="w-fit">{post.category}</Badge>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">
                    {post.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4">{post.excerpt}</CardDescription>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <User className="h-3 w-3" /> {post.author}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" /> {post.date}
                    </span>
                  </div>
                  <Link to={`/blog/${post.id}`}>
                    <Button variant="ghost" size="sm" className="p-0 h-auto text-primary">
                      Read More <ArrowRight className="ml-1 h-3 w-3" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No articles found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Subscribe to Our Newsletter</h2>
          <p className="text-blue-100 mb-8 max-w-xl mx-auto">
            Get the latest visa updates, immigration news, and expert tips delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <Input placeholder="Enter your email" className="bg-white/10 border-white/20 text-white placeholder:text-blue-200" />
            <Button className="bg-visa-orange hover:bg-visa-orange/90">
              Subscribe
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Blog;

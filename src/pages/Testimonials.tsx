import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      name: "Rahul Sharma",
      role: "Software Engineer",
      country: "USA",
      visa: "H1-B Visa",
      image: "👨‍💻",
      rating: 5,
      text: "Mannava Consultancy made my H1-B visa process incredibly smooth. Their expertise and attention to detail helped me secure my visa on the first attempt. I'm now working at a top tech company in Silicon Valley!",
      date: "December 2023"
    },
    {
      name: "Priya Patel",
      role: "Student",
      country: "Canada",
      visa: "Study Permit",
      image: "👩‍🎓",
      rating: 5,
      text: "I got admission to University of Toronto and Mannava Consultancy guided me through every step of the study permit process. Their team was responsive and professional. Highly recommend!",
      date: "November 2023"
    },
    {
      name: "Mohammed Hussain",
      role: "Business Owner",
      country: "UK",
      visa: "Business Visa",
      image: "👨‍💼",
      rating: 5,
      text: "The business visa process for UK seemed complex, but the team at Mannava made it simple. They helped with all documentation and I got my visa approved in just 2 weeks!",
      date: "October 2023"
    },
    {
      name: "Anita Desai & Family",
      role: "Family",
      country: "Australia",
      visa: "PR (189 Visa)",
      image: "👨‍👩‍👧‍👦",
      rating: 5,
      text: "Our family's Australian PR journey was handled beautifully by Mannava Consultancy. From points assessment to final grant, they were with us every step. Now we're settled in Melbourne!",
      date: "September 2023"
    },
    {
      name: "Kiran Reddy",
      role: "IT Professional",
      country: "Germany",
      visa: "Blue Card",
      image: "👩‍💻",
      rating: 5,
      text: "Getting the EU Blue Card seemed daunting, but Mannava's expertise made it achievable. Their knowledge of German visa requirements is exceptional. Thank you for changing my life!",
      date: "August 2023"
    },
    {
      name: "Suresh & Lakshmi",
      role: "Retired Couple",
      country: "USA",
      visa: "Tourist Visa",
      image: "👴👵",
      rating: 5,
      text: "We wanted to visit our son in USA. Mannava Consultancy helped us with all the documentation for B2 visa. The process was hassle-free and we got 10-year multiple entry visa!",
      date: "July 2023"
    },
  ];

  const stats = [
    { label: "Successful Visas", value: "25,000+" },
    { label: "Client Satisfaction", value: "4.9/5" },
    { label: "Success Rate", value: "98%" },
    { label: "Countries Covered", value: "50+" },
  ];

  const videoTestimonials = [
    { name: "Arun Kumar", visa: "Canada PR", thumbnail: "🎬" },
    { name: "Sneha Iyer", visa: "UK Study", thumbnail: "🎬" },
    { name: "Vikram Joshi", visa: "USA H1-B", thumbnail: "🎬" },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <Badge className="bg-white/20 text-white mb-4">Testimonials</Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">What Our Clients Say</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Real stories from real people who achieved their international dreams with us.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Testimonial */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
              <CardContent className="pt-8 pb-8 px-8">
                <Quote className="h-12 w-12 text-primary/30 mb-4" />
                <p className="text-lg mb-6 italic">
                  "{testimonials[currentSlide].text}"
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="text-4xl">{testimonials[currentSlide].image}</div>
                    <div>
                      <h4 className="font-bold">{testimonials[currentSlide].name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {testimonials[currentSlide].visa} • {testimonials[currentSlide].country}
                      </p>
                      <div className="flex mt-1">
                        {[...Array(testimonials[currentSlide].rating)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="icon"
                      onClick={() => setCurrentSlide(prev => prev === 0 ? testimonials.length - 1 : prev - 1)}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="outline" 
                      size="icon"
                      onClick={() => setCurrentSlide(prev => prev === testimonials.length - 1 ? 0 : prev + 1)}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
            <div className="flex justify-center gap-2 mt-4">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentSlide ? 'bg-primary' : 'bg-gray-300'
                  }`}
                  onClick={() => setCurrentSlide(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* All Testimonials Grid */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">More Success Stories</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-card transition-all">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">{testimonial.image}</div>
                    <div>
                      <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                      <CardDescription>{testimonial.role}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Badge variant="secondary" className="mb-3">{testimonial.visa}</Badge>
                  <p className="text-sm text-muted-foreground mb-4">"{testimonial.text}"</p>
                  <div className="flex items-center justify-between">
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground">{testimonial.date}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Video Testimonials</h2>
            <p className="text-muted-foreground">Hear directly from our clients</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {videoTestimonials.map((video, index) => (
              <Card key={index} className="hover:shadow-card transition-all cursor-pointer group">
                <CardContent className="pt-6">
                  <div className="aspect-video bg-secondary rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                    <span className="text-6xl">{video.thumbnail}</span>
                  </div>
                  <h3 className="font-semibold">{video.name}</h3>
                  <p className="text-sm text-muted-foreground">{video.visa}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Write Your Success Story?</h2>
          <p className="text-blue-100 mb-8 max-w-xl mx-auto">
            Join thousands of successful applicants who trusted Mannava Consultancy.
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-visa-orange hover:bg-visa-orange/90">
              Start Your Journey
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Testimonials;

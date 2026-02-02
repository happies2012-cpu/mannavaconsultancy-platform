import { Mail, MapPin, Phone, Facebook, Twitter, Linkedin, Instagram, Youtube, Send } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-visa-blue text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center">
              <img src={logo} alt="Mannava Consultancy" className="h-16 w-auto" />
            </div>
            <p className="text-blue-100 text-sm leading-relaxed">
              Your trusted partner for visa and immigration services. We help you navigate the complex world of visas with expert guidance and personalized support. With 10+ years of experience, we've helped over 15,000 clients achieve their dreams.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Facebook className="h-5 w-5 text-white" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Twitter className="h-5 w-5 text-white" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Linkedin className="h-5 w-5 text-white" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Instagram className="h-5 w-5 text-white" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Youtube className="h-5 w-5 text-white" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Our Services</h3>
            <ul className="space-y-2">
              <li><Link to="/study-abroad" className="text-blue-100 hover:text-white transition-colors text-sm">Study Abroad Visas</Link></li>
              <li><Link to="/work-business" className="text-blue-100 hover:text-white transition-colors text-sm">Work & Business Visas</Link></li>
              <li><Link to="/tourism" className="text-blue-100 hover:text-white transition-colors text-sm">Travel & Tourism</Link></li>
              <li><Link to="/visa-extension" className="text-blue-100 hover:text-white transition-colors text-sm">Visa Extension</Link></li>
              <li><Link to="/documents" className="text-blue-100 hover:text-white transition-colors text-sm">Document Verification</Link></li>
              <li><Link to="/immigration" className="text-blue-100 hover:text-white transition-colors text-sm">Immigration Consultation</Link></li>
              <li><Link to="/pricing" className="text-blue-100 hover:text-white transition-colors text-sm">Pricing Plans</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-blue-100 hover:text-white transition-colors text-sm">About Us</Link></li>
              <li><Link to="/team" className="text-blue-100 hover:text-white transition-colors text-sm">Our Team</Link></li>
              <li><Link to="/track" className="text-blue-100 hover:text-white transition-colors text-sm">Track Application</Link></li>
              <li><Link to="/apply" className="text-blue-100 hover:text-white transition-colors text-sm">Apply for Visa</Link></li>
              <li><Link to="/blog" className="text-blue-100 hover:text-white transition-colors text-sm">Blog</Link></li>
              <li><Link to="/contact" className="text-blue-100 hover:text-white transition-colors text-sm">Contact</Link></li>
              <li><Link to="/faq" className="text-blue-100 hover:text-white transition-colors text-sm">FAQ</Link></li>
              <li><Link to="/testimonials" className="text-blue-100 hover:text-white transition-colors text-sm">Testimonials</Link></li>
              <li><Link to="/careers" className="text-blue-100 hover:text-white transition-colors text-sm">Careers</Link></li>
              <li><Link to="/privacy" className="text-blue-100 hover:text-white transition-colors text-sm">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-blue-100 hover:text-white transition-colors text-sm">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact Information</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-visa-orange" />
                <span className="text-blue-100 text-sm">info@mannavaconsultants.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-visa-orange" />
                <span className="text-blue-100 text-sm">Hyderabad, Telangana, India</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-visa-orange" />
                <span className="text-blue-100 text-sm">+91 99512 61166</span>
              </div>
            </div>
            <div className="pt-4">
              <h4 className="font-semibold text-sm mb-2">Subscribe to Newsletter</h4>
              <div className="flex gap-2">
                <Input
                  placeholder="Your email"
                  className="bg-white/10 border-white/20 text-white placeholder:text-blue-200 text-sm"
                />
                <Button size="sm" className="bg-visa-orange hover:bg-visa-orange/90">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-blue-300/20 flex flex-col md:flex-row justify-between items-center">
          <p className="text-blue-100 text-sm">
            © 2024 Mannava Consultancy. All rights reserved.
          </p>
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <Link to="/privacy" className="text-blue-100 text-sm hover:text-white">Privacy</Link>
            <Link to="/terms" className="text-blue-100 text-sm hover:text-white">Terms</Link>
            <Link to="/sitemap" className="text-blue-100 text-sm hover:text-white">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

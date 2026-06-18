import { Link } from "wouter";
import { Facebook, Linkedin, Instagram, Mail, MapPin, Phone } from "lucide-react";

/**
 * Footer Component
 * Design: Warm Humanistic Modernism
 * - Terracotta background with warm gold accents
 * - Social media links
 * - Contact information
 * - Quick navigation links
 */

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div>
            <img
              src="/assets/emidatrav-logo.png"
              alt="Emidatrav Foundation Logo"
              className="h-14 w-auto mb-4 rounded-sm bg-white object-contain"
            />
            <p className="text-sm opacity-90">
              Transforming lives through education, employment, and support in Uganda.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-accent">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/">
                  <a className="text-sm hover:text-accent transition-colors">Home</a>
                </Link>
              </li>
              <li>
                <Link href="/about">
                  <a className="text-sm hover:text-accent transition-colors">About Us</a>
                </Link>
              </li>
              <li>
                <Link href="/activities">
                  <a className="text-sm hover:text-accent transition-colors">Activities</a>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <a className="text-sm hover:text-accent transition-colors">Contact</a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-accent">Our Programs</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm hover:text-accent transition-colors">
                  Education Programs
                </a>
              </li>
              <li>
                <a href="#" className="text-sm hover:text-accent transition-colors">
                  Youth Employment
                </a>
              </li>
              <li>
                <a href="#" className="text-sm hover:text-accent transition-colors">
                  Human Trafficking Awareness
                </a>
              </li>
              <li>
                <a href="#" className="text-sm hover:text-accent transition-colors">
                  Counselling & Support
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-accent">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span className="text-sm">Kampala, Uganda</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <a href="tel:+256" className="text-sm hover:text-accent transition-colors">
                  +256 752 725 347 / +256 785 025 427
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <a
                  href="mailto:info@emidatrav.org"
                  className="text-sm hover:text-accent transition-colors"
                >
                  info@emidatrav.org
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="border-t border-primary-foreground/20 pt-8 mb-8">
          <h3 className="font-bold text-lg mb-4 text-accent">Follow Us</h3>
          <div className="flex gap-4">
            <a
              href="https://facebook.com/emidatravfoundation"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-200"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com/company/emidatravfoundation"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-200"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://instagram.com/emidatravfoundation"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-200"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-primary-foreground/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm opacity-90">
          <p>&copy; {currentYear} Emidatrav Foundation. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-accent transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-accent transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}



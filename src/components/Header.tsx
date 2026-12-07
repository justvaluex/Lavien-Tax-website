"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <img 
              src="/logos/lavien-logo-concept-1.svg" 
              alt="Lavien Tax Service Logo" 
              className="h-12 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-primary-navy font-medium transition-colors">
              Home
            </Link>
            <Link href="/services" className="text-gray-700 hover:text-primary-navy font-medium transition-colors">
              Services
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-primary-navy font-medium transition-colors">
              About
            </Link>
            <Link href="/pricing" className="text-gray-700 hover:text-primary-navy font-medium transition-colors">
              Pricing
            </Link>
            <Link href="/resources" className="text-gray-700 hover:text-primary-navy font-medium transition-colors">
              Resources
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-primary-navy font-medium transition-colors">
              Contact
            </Link>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <a href="tel:+15551234567" className="flex items-center space-x-2 text-primary-navy hover:text-primary-green transition-colors">
              <Phone className="w-5 h-5" />
              <span className="font-medium">(555) 123-4567</span>
            </a>
            <Link href="/contact" className="btn-primary">
              Book Consultation
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-700 hover:text-primary-navy"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              <Link href="/" className="text-gray-700 hover:text-primary-navy font-medium">
                Home
              </Link>
              <Link href="/services" className="text-gray-700 hover:text-primary-navy font-medium">
                Services
              </Link>
              <Link href="/about" className="text-gray-700 hover:text-primary-navy font-medium">
                About
              </Link>
              <Link href="/pricing" className="text-gray-700 hover:text-primary-navy font-medium">
                Pricing
              </Link>
              <Link href="/resources" className="text-gray-700 hover:text-primary-navy font-medium">
                Resources
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-primary-navy font-medium">
                Contact
              </Link>
              <div className="flex flex-col space-y-2 pt-4 border-t border-gray-200">
                <a href="tel:+15551234567" className="flex items-center space-x-2 text-primary-navy font-medium">
                  <Phone className="w-5 h-5" />
                  <span>(555) 123-4567</span>
                </a>
                <Link href="/contact" className="btn-primary text-center">
                  Book Consultation
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

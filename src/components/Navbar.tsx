'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Phone, MapPin, Calendar } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Facilities', href: '/facilities' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Contact', href: '/contact' },
  ];

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isOpen && !(event.target as Element).closest('nav')) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  return (
    <>
      {/* Top Bar - Hidden on mobile */}
      <div className="bg-primary-600 text-white py-2 hidden sm:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center space-x-6">
              <div className="flex items-center">
                <Phone className="h-4 w-4 mr-2" />
                <span className="font-medium">Emergency: +91 98765 43210</span>
              </div>
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-2" />
                <span>Surendranagar, Gujarat</span>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <Link href="/appointment" className="hover:text-primary-200 transition-colors flex items-center">
                <Calendar className="h-4 w-4 mr-1" />
                Book Appointment
              </Link>
              <Link href="/contact" className="hover:text-primary-200 transition-colors">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className={`bg-white shadow-lg sticky top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'shadow-xl' : 'shadow-lg'
      }`}>
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center flex-shrink-0">
              <div className="flex items-center space-x-3">
                <div className="relative w-12 h-12 lg:w-[10vw] lg:h-[10vh]">
                  <Image
                    src="/luv-kush-logo.png"
                    alt="LuvKush Children's Hospital Logo"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
               
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center xl:space-x-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="px-2 py-1 text-gray-700 hover:text-primary-600 hover:bg-primary-50 font-medium transition-all duration-200 rounded-lg"
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* Desktop CTA Button */}
            <div className="hidden lg:flex items-center ml-6">
              <Link
                href="/appointment"
                className="btn-primary flex items-center"
              >
                <Calendar className="h-4 w-4 mr-2" />
                Book Appointment
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden flex items-center space-x-3">
              {/* Mobile Emergency Button */}
              <Link
                href="tel:+919876543210"
                className="sm:hidden bg-red-600 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors flex items-center"
              >
                <Phone className="h-4 w-4 mr-1" />
                Call
              </Link>
              
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-700 hover:text-primary-600 focus:outline-none focus:text-primary-600 p-2 rounded-lg hover:bg-gray-100 transition-colors"
                aria-label="Toggle menu"
              >
                {isOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden bg-white border-t border-gray-200 shadow-lg">
            <div className="px-4 py-4 space-y-1">
              {/* Mobile Emergency Contact */}
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-red-800">Emergency</p>
                    <p className="text-xs text-red-600">Available 24/7</p>
                  </div>
                  <Link
                    href="tel:+919876543210"
                    className="btn-emergency text-sm"
                    onClick={() => setIsOpen(false)}
                  >
                    <Phone className="h-4 w-4 mr-1" />
                    Call Now
                  </Link>
                </div>
              </div>

              {/* Navigation Links */}
              <div className="grid grid-cols-2 gap-2">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="px-3 py-3 text-gray-700 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors duration-200 text-sm font-medium"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              {/* Mobile CTA Buttons */}
              <div className="pt-4 border-t border-gray-200 space-y-3">
                <Link
                  href="/appointment"
                  className="btn-primary w-full text-center flex items-center justify-center"
                  onClick={() => setIsOpen(false)}
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  Book Appointment
                </Link>
                <Link
                  href="/contact"
                  className="btn-secondary w-full text-center"
                  onClick={() => setIsOpen(false)}
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;

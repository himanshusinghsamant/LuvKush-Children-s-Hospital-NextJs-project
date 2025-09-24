'use client';

import { useState } from 'react';
import { Send, MessageSquare, Phone, Mail } from 'lucide-react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact Form Data:', formData);
    alert('Message sent successfully! We will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Get in Touch</h2>
        <p className="text-gray-600">Have a question or need assistance? We're here to help!</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Full Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Enter your full name"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email Address *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Enter your email"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="+91 98765 43210"
            />
          </div>

          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
              Subject *
            </label>
            <select
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="">Select a subject</option>
              <option value="appointment">Appointment Booking</option>
              <option value="emergency">Emergency Query</option>
              <option value="general">General Inquiry</option>
              <option value="feedback">Feedback</option>
              <option value="complaint">Complaint</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
            Message *
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            required
            rows={6}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="Please describe your query or concern..."
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <button
            type="submit"
            className="btn-primary flex-1 flex items-center justify-center"
          >
            <Send className="h-5 w-5 mr-2" />
            Send Message
          </button>
          
          <a
            href="https://wa.me/919876543210?text=Hi, I have a query about LuvKush Children's Hospital."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary flex-1 flex items-center justify-center"
          >
            <MessageSquare className="h-5 w-5 mr-2" />
            WhatsApp Chat
          </a>
        </div>
      </form>

      {/* Quick Contact Options */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="text-center p-6 bg-primary-50 rounded-xl">
          <Phone className="h-8 w-8 text-primary-600 mx-auto mb-3" />
          <h3 className="font-semibold text-gray-900 mb-2">Call Us</h3>
          <p className="text-gray-600 text-sm mb-2">Emergency: +91 98765 43210</p>
          <p className="text-gray-600 text-sm">Reception: +91 2752 123456</p>
        </div>

        <div className="text-center p-6 bg-primary-50 rounded-xl">
          <Mail className="h-8 w-8 text-primary-600 mx-auto mb-3" />
          <h3 className="font-semibold text-gray-900 mb-2">Email Us</h3>
          <p className="text-gray-600 text-sm">info@luvkushhospital.com</p>
        </div>

        <div className="text-center p-6 bg-primary-50 rounded-xl">
          <MessageSquare className="h-8 w-8 text-primary-600 mx-auto mb-3" />
          <h3 className="font-semibold text-gray-900 mb-2">WhatsApp</h3>
          <p className="text-gray-600 text-sm">Quick responses</p>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;

import { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import { Phone, Mail, MapPin, Clock, MessageSquare, Navigation } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Us - LuvKush Children\'s Hospital | Get in Touch',
  description: 'Contact LuvKush Children\'s Hospital in Surendranagar, Gujarat. Emergency hotline, appointment booking, and general inquiries. We\'re here to help!',
  keywords: 'contact us, hospital contact, emergency number, appointment booking, Surendranagar, Gujarat, pediatric hospital',
};

export default function ContactPage() {
  const contactInfo = [
    {
      icon: Phone,
      title: 'Emergency Hotline',
      details: ['+91 98765 43210', 'Available 24/7'],
      description: 'For medical emergencies requiring immediate attention',
      color: 'bg-red-500'
    },
    {
      icon: Phone,
      title: 'Reception',
      details: ['+91 2752 123456', 'Mon-Sat: 9 AM - 8 PM'],
      description: 'For appointments and general inquiries',
      color: 'bg-blue-500'
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['info@luvkushhospital.com', 'support@luvkushhospital.com'],
      description: 'Send us your queries and we\'ll respond within 24 hours',
      color: 'bg-green-500'
    },
    {
      icon: MessageSquare,
      title: 'WhatsApp',
      details: ['+91 98765 43210', 'Quick responses'],
      description: 'Chat with us for instant support and appointment booking',
      color: 'bg-green-600'
    }
  ];

  const departments = [
    { name: 'General Pediatrics', phone: '+91 2752 123456' },
    { name: 'Neonatology (NICU)', phone: '+91 98765 43210' },
    { name: 'Pediatric Surgery', phone: '+91 2752 123457' },
    { name: 'Emergency Department', phone: '+91 98765 43210' },
    { name: 'Vaccination Center', phone: '+91 2752 123458' },
    { name: 'Child Psychology', phone: '+91 2752 123459' }
  ];

  const officeHours = [
    { day: 'Monday - Saturday', hours: '9:00 AM - 8:00 PM' },
    { day: 'Sunday', hours: '9:00 AM - 2:00 PM' },
    { day: 'Emergency Services', hours: '24/7 Available' },
    { day: 'NICU', hours: '24/7 Available' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-pink-lighter text-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold font-display mb-6">
              Contact Us
            </h1>
            <p className="text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto">
              We're here to help! Get in touch with us for appointments, 
              emergencies, or any questions about your child's healthcare.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Get in Touch
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the most convenient way to reach us. We're always here to help.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((contact, index) => (
              <div key={index} className="card text-center group hover:scale-105 transition-transform duration-300">
                <div className={`w-16 h-16 ${contact.color} rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <contact.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{contact.title}</h3>
                <div className="space-y-1 mb-4">
                  {contact.details.map((detail, i) => (
                    <p key={i} className="text-gray-600 font-medium">{detail}</p>
                  ))}
                </div>
                <p className="text-sm text-gray-500">{contact.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Map */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <ContactForm />
            </div>

            {/* Map and Location Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Find Us</h2>
                <div className="card">
                  <div className="aspect-w-16 aspect-h-9 mb-6">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.234567890123!2d71.12345678901234!3d22.12345678901234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDA3JzI0LjQiTiA3McKwMDcnMjQuNCJF!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                      width="100%"
                      height="300"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="rounded-lg"
                    ></iframe>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <MapPin className="h-6 w-6 text-primary-600 mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">Address</h3>
                        <p className="text-gray-600">
                          Near Railway Station<br />
                          Surendranagar, Gujarat 363001<br />
                          India
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <Navigation className="h-6 w-6 text-primary-600 mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">Directions</h3>
                        <p className="text-gray-600">
                          Located near Surendranagar Railway Station, easily accessible by road and rail. 
                          Ample parking available.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Office Hours */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Office Hours</h3>
                <div className="card">
                  <div className="space-y-4">
                    {officeHours.map((schedule, index) => (
                      <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                        <span className="font-medium text-gray-900">{schedule.day}</span>
                        <span className="text-gray-600">{schedule.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Department Contacts */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Department Contacts
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Contact specific departments directly for specialized care and inquiries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {departments.map((dept, index) => (
              <div key={index} className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{dept.name}</h3>
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4 text-primary-600" />
                  <a
                    href={`tel:${dept.phone}`}
                    className="text-primary-600 hover:text-primary-700 font-medium"
                  >
                    {dept.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Contact Banner */}
      <section className="py-16 bg-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8">
            <div className="flex items-center space-x-3">
              <Phone className="h-8 w-8" />
              <div>
                <h3 className="text-2xl font-bold">Medical Emergency?</h3>
                <p className="text-red-100">Call our emergency hotline immediately</p>
              </div>
            </div>
            <div className="text-3xl font-bold">+91 98765 43210</div>
            <a
              href="tel:+919876543210"
              className="btn-emergency bg-white text-red-600 hover:bg-gray-50"
            >
              <Phone className="h-5 w-5 mr-2" />
              Call Emergency
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quick answers to common questions about our services and procedures.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  How do I book an appointment?
                </h3>
                <p className="text-gray-600">
                  You can book an appointment online through our website, call our reception, 
                  or use WhatsApp for quick booking.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  What should I bring to the appointment?
                </h3>
                <p className="text-gray-600">
                  Bring your child's Aadhar card, previous medical records, vaccination card, 
                  and list of current medications.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Do you accept insurance?
                </h3>
                <p className="text-gray-600">
                  Yes, we accept most major insurance plans and also support cashless treatment 
                  for eligible policies.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  What are your emergency services?
                </h3>
                <p className="text-gray-600">
                  We provide 24/7 emergency care with dedicated pediatric emergency team 
                  and ambulance services.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Can I get a second opinion?
                </h3>
                <p className="text-gray-600">
                  Absolutely! We encourage second opinions and can arrange consultations 
                  with our specialist doctors.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Do you provide telemedicine services?
                </h3>
                <p className="text-gray-600">
                  Yes, we offer telemedicine consultations for follow-ups and non-emergency 
                  consultations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

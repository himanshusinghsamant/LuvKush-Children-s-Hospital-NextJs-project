import { Metadata } from 'next';
import ServiceCard from '@/components/ServiceCard';
import { 
  Stethoscope, 
  Baby, 
  Syringe, 
  Activity, 
  Heart, 
  Brain, 
  Shield, 
  Users,
  Calendar,
  Phone,
  CheckCircle,
  Star,
  Clock,
  MapPin
} from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Our Services - LuvKush Children\'s Hospital | Comprehensive Pediatric Care',
  description: 'Explore our comprehensive pediatric services including OPD, vaccination, NICU, health checkups, emergency care, counseling, and more.',
  keywords: 'pediatric services, OPD, vaccination, NICU, health checkups, emergency care, counseling, child healthcare',
};

export default function ServicesPage() {
  const services = [
    {
      id: 'opd-services',
      title: 'Outpatient Department (OPD)',
      description: 'Comprehensive outpatient care for children with expert pediatricians and modern facilities.',
      icon: Stethoscope,
      features: [
        'General pediatric consultations',
        'Specialist consultations',
        'Follow-up visits and monitoring',
        'Health checkups and screenings',
        'Diagnostic services',
        'Prescription and medication guidance'
      ],
      color: 'bg-blue-500',
      timing: 'Mon-Sat: 9 AM - 6 PM',
      fee: '₹500-700'
    },
    {
      id: 'vaccination',
      title: 'Vaccination Services',
      description: 'Complete immunization services with certified vaccines and expert guidance on vaccination schedules.',
      icon: Syringe,
      features: [
        'All vaccines as per national schedule',
        'Travel vaccines and certificates',
        'Adult vaccination services',
        'Vaccine safety monitoring',
        'Immunization record maintenance',
        'Post-vaccination care'
      ],
      color: 'bg-green-500',
      timing: 'Mon-Sat: 9 AM - 5 PM',
      fee: '₹200-500'
    },
    {
      id: 'nicu-care',
      title: 'NICU Services',
      description: '24/7 neonatal intensive care with state-of-the-art facilities for premature and critically ill newborns.',
      icon: Baby,
      features: [
        '24/7 neonatal intensive care',
        'Premature baby management',
        'Respiratory support',
        'Feeding assistance',
        'Developmental care',
        'Family-centered approach'
      ],
      color: 'bg-pink-500',
      timing: '24/7 Available',
      fee: '₹600-800'
    },
    {
      id: 'health-checkups',
      title: 'Health Checkups',
      description: 'Comprehensive health assessments and preventive care for children of all ages.',
      icon: Heart,
      features: [
        'Annual health checkups',
        'Growth and development assessment',
        'Nutritional evaluation',
        'Vision and hearing screening',
        'Blood tests and diagnostics',
        'Health counseling'
      ],
      color: 'bg-red-500',
      timing: 'Mon-Sat: 9 AM - 5 PM',
      fee: '₹400-600'
    },
    {
      id: 'emergency-care',
      title: 'Emergency Care',
      description: '24/7 emergency services with dedicated pediatric emergency team and ambulance services.',
      icon: Shield,
      features: [
        '24/7 pediatric emergency',
        'Trauma care and management',
        'Critical care services',
        'Ambulance services',
        'Emergency surgery',
        'Family support'
      ],
      color: 'bg-red-600',
      timing: '24/7 Available',
      fee: '₹800-1200'
    },
    {
      id: 'counseling',
      title: 'Counseling Services',
      description: 'Mental health and behavioral counseling for children and families.',
      icon: Brain,
      features: [
        'Child psychology services',
        'Behavioral therapy',
        'Family counseling',
        'Learning disability support',
        'Autism spectrum care',
        'School consultation'
      ],
      color: 'bg-indigo-500',
      timing: 'Mon-Fri: 2 PM - 6 PM',
      fee: '₹400-600'
    },
    {
      id: 'surgery',
      title: 'Pediatric Surgery',
      description: 'Minimally invasive surgical procedures for children with expert surgical care.',
      icon: Activity,
      features: [
        'Laparoscopic surgery',
        'Emergency surgery',
        'Day care procedures',
        'Post-operative care',
        'Pain management',
        'Family counseling'
      ],
      color: 'bg-purple-500',
      timing: 'Mon-Sat: 10 AM - 7 PM',
      fee: '₹700-1000'
    },
    {
      id: 'nutrition',
      title: 'Nutrition Services',
      description: 'Specialized nutritional care and feeding support for children.',
      icon: Heart,
      features: [
        'Nutritional assessment',
        'Feeding difficulties management',
        'Growth monitoring',
        'Dietary planning',
        'Malnutrition treatment',
        'Obesity management'
      ],
      color: 'bg-orange-500',
      timing: 'Mon-Sat: 11 AM - 5 PM',
      fee: '₹450-650'
    }
  ];

  const additionalServices = [
    {
      title: 'Ambulance Services',
      description: '24/7 ambulance services for emergency transport',
      icon: Shield
    },
    {
      title: 'Pharmacy',
      description: 'In-house pharmacy with pediatric medications',
      icon: Syringe
    },
    {
      title: 'Laboratory Services',
      description: 'Complete diagnostic laboratory services',
      icon: Activity
    },
    {
      title: 'Radiology Services',
      description: 'X-ray, ultrasound, and imaging services',
      icon: Heart
    },
    {
      title: 'Play Therapy',
      description: 'Therapeutic play sessions for children',
      icon: Users
    },
    {
      title: 'Parent Education',
      description: 'Educational programs for parents',
      icon: Brain
    }
  ];

  const serviceProcess = [
    {
      step: 1,
      title: 'Initial Consultation',
      description: 'Schedule an appointment or walk-in for consultation'
    },
    {
      step: 2,
      title: 'Assessment',
      description: 'Comprehensive evaluation and diagnosis'
    },
    {
      step: 3,
      title: 'Treatment Plan',
      description: 'Personalized treatment plan development'
    },
    {
      step: 4,
      title: 'Follow-up Care',
      description: 'Ongoing monitoring and follow-up visits'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-pink-lighter text-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold font-display mb-6">
              Our Services
            </h1>
            <p className="text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive pediatric healthcare services designed to meet all your 
              child's medical needs under one roof.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Core Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We provide a wide range of pediatric healthcare services with expert 
              medical professionals and modern facilities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service) => (
              <div key={service.id} className="card group hover:scale-105 transition-transform duration-300">
                <div className="flex items-start space-x-4 mb-6">
                  <div className={`p-3 rounded-xl ${service.color} group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors mb-2">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Services Include:</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-sm text-gray-600">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-gray-500" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">Timing</p>
                        <p className="text-sm text-gray-600">{service.timing}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Star className="h-4 w-4 text-gray-500" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">Consultation Fee</p>
                        <p className="text-sm text-gray-600">{service.fee}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-4">
                    <Link
                      href={`/appointment?service=${service.id}`}
                      className="btn-primary flex-1 text-center"
                    >
                      <Calendar className="h-4 w-4 mr-2 inline" />
                      Book Service
                    </Link>
                    <Link
                      href="/contact"
                      className="btn-secondary flex-1 text-center"
                    >
                      <Phone className="h-4 w-4 mr-2 inline" />
                      Inquire Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Additional Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Supporting services that complement our core healthcare offerings.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalServices.map((service, index) => (
              <div key={index} className="card text-center group hover:scale-105 transition-transform duration-300">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-600 transition-colors duration-300">
                  <service.icon className="h-6 w-6 text-primary-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Process */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Service Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Simple steps to access our healthcare services for your child.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {serviceProcess.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  {step.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Services?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We are committed to providing the highest quality pediatric healthcare 
              services with compassion and expertise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Expert Team</h3>
              <p className="text-gray-600">
                Our experienced pediatricians and specialists are dedicated to providing 
                the best possible care for your child.
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Modern Facilities</h3>
              <p className="text-gray-600">
                State-of-the-art equipment and modern facilities ensure accurate diagnosis 
                and effective treatment.
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Child-Friendly</h3>
              <p className="text-gray-600">
                Our services are designed to be child-friendly, making healthcare visits 
                a positive experience for your little ones.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Locations */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Service Locations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Conveniently located in Surendranagar with easy access and ample parking.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="card">
                <div className="flex items-start space-x-4 mb-6">
                  <MapPin className="h-8 w-8 text-primary-600 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Main Hospital</h3>
                    <p className="text-gray-600 mb-4">
                      All services available at our main hospital location
                    </p>
                    <div className="space-y-2 text-sm">
                      <p><strong>Address:</strong> Near Railway Station, Surendranagar, Gujarat 363001</p>
                      <p><strong>Phone:</strong> +91 2752 123456</p>
                      <p><strong>Emergency:</strong> +91 98765 43210</p>
                      <p><strong>Hours:</strong> Mon-Sat: 9 AM - 8 PM, Sun: 9 AM - 2 PM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.234567890123!2d71.12345678901234!3d22.12345678901234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDA3JzI0LjQiTiA3McKwMDcnMjQuNCJF!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-lg shadow-lg"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Access Our Services?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto">
            Book an appointment or contact us to learn more about our comprehensive 
            pediatric healthcare services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/appointment" className="btn-primary bg-white text-primary-600 hover:bg-gray-50">
              <Calendar className="h-5 w-5 mr-2" />
              Book Appointment
            </Link>
            <Link href="/contact" className="btn-secondary border-white text-white hover:bg-white hover:text-primary-600">
              <Phone className="h-5 w-5 mr-2" />
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

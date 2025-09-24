import { Metadata } from 'next';
import AppointmentForm from '@/components/AppointmentForm';
import { Calendar, Clock, Phone, MapPin, CheckCircle, Star } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Book Appointment - LuvKush Children\'s Hospital | Schedule Your Visit',
  description: 'Book an appointment with our expert pediatricians at LuvKush Children\'s Hospital. Easy online booking, emergency appointments available 24/7.',
  keywords: 'book appointment, pediatrician appointment, child doctor, online booking, emergency appointment, Surendranagar',
};

export default function AppointmentPage() {
  const appointmentTypes = [
    {
      icon: Calendar,
      title: 'Regular Consultation',
      description: 'Scheduled appointments for routine checkups, follow-ups, and non-emergency concerns.',
      duration: '30-45 minutes',
      fee: '₹500-700',
      availability: 'Mon-Sat: 9 AM - 6 PM'
    },
    {
      icon: Phone,
      title: 'Emergency Consultation',
      description: 'Immediate care for urgent medical situations requiring prompt attention.',
      duration: 'Immediate',
      fee: '₹800-1000',
      availability: '24/7 Available'
    },
    {
      icon: Clock,
      title: 'Follow-up Visit',
      description: 'Post-treatment checkups and monitoring of ongoing health conditions.',
      duration: '15-30 minutes',
      fee: '₹300-500',
      availability: 'As per doctor\'s recommendation'
    }
  ];

  const bookingSteps = [
    {
      step: 1,
      title: 'Fill the Form',
      description: 'Provide your child\'s and your contact information along with appointment preferences.'
    },
    {
      step: 2,
      title: 'Select Doctor & Time',
      description: 'Choose your preferred doctor and available time slot that works for you.'
    },
    {
      step: 3,
      title: 'Confirmation',
      description: 'We\'ll confirm your appointment within 24 hours via phone or WhatsApp.'
    },
    {
      step: 4,
      title: 'Visit Hospital',
      description: 'Arrive 15 minutes early for your appointment with necessary documents.'
    }
  ];

  const tips = [
    'Bring your child\'s previous medical records and vaccination card',
    'Arrive 15 minutes before your scheduled appointment time',
    'Inform us if you need to reschedule or cancel at least 2 hours in advance',
    'For emergency situations, call our emergency hotline immediately',
    'Bring a list of current medications your child is taking',
    'Prepare any questions you want to ask the doctor'
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-pink-lighter text-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold font-display mb-6">
              Book an Appointment
            </h1>
            <p className="text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto">
              Schedule your child's visit with our expert pediatricians. 
              Easy online booking with confirmation within 24 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Appointment Types */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Types of Appointments
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the type of appointment that best suits your child's needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {appointmentTypes.map((type, index) => (
              <div key={index} className="card text-center group hover:scale-105 transition-transform duration-300">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary-600 transition-colors duration-300">
                  <type.icon className="h-8 w-8 text-primary-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{type.title}</h3>
                <p className="text-gray-600 mb-4">{type.description}</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Duration:</span>
                    <span className="font-medium">{type.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Fee:</span>
                    <span className="font-medium">{type.fee}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Available:</span>
                    <span className="font-medium">{type.availability}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Process */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              How to Book an Appointment
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Simple steps to schedule your child's visit with our expert doctors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {bookingSteps.map((step, index) => (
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

      {/* Appointment Form */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AppointmentForm />
        </div>
      </section>

      {/* Important Information */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Important Information
              </h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Emergency Care</h3>
                    <p className="text-gray-600">
                      For medical emergencies, call our 24/7 emergency hotline: 
                      <a href="tel:+919876543210" className="text-primary-600 font-medium ml-1">
                        +91 98765 43210
                      </a>
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Cancellation Policy</h3>
                    <p className="text-gray-600">
                      Please inform us at least 2 hours in advance if you need to cancel or reschedule.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Payment Methods</h3>
                    <p className="text-gray-600">
                      We accept cash, cards, UPI, and digital payments. Insurance claims are also supported.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Documents Required</h3>
                    <p className="text-gray-600">
                      Please bring your child's Aadhar card, previous medical records, and vaccination card.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Pre-Appointment Tips
              </h2>
              <div className="space-y-3">
                {tips.map((tip, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <Star className="h-5 w-5 text-yellow-400 mt-1 flex-shrink-0" />
                    <p className="text-gray-600">{tip}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Need Help Booking?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our team is here to help you schedule your appointment. Contact us for assistance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center">
              <Phone className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Call Us</h3>
              <p className="text-gray-600 mb-4">
                Speak directly with our appointment team
              </p>
              <a
                href="tel:+919876543210"
                className="text-primary-600 font-semibold hover:text-primary-700"
              >
                +91 98765 43210
              </a>
            </div>

            <div className="card text-center">
              <MapPin className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Visit Us</h3>
              <p className="text-gray-600 mb-4">
                Walk-in appointments available
              </p>
              <p className="text-gray-600">
                Near Railway Station<br />
                Surendranagar, Gujarat 363001
              </p>
            </div>

            <div className="card text-center">
              <Clock className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Office Hours</h3>
              <p className="text-gray-600 mb-4">
                Regular appointment hours
              </p>
              <p className="text-gray-600">
                Mon - Sat: 9:00 AM - 8:00 PM<br />
                Sunday: 9:00 AM - 2:00 PM<br />
                Emergency: 24/7
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Banner */}
      <section className="py-16 bg-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8">
            <div className="flex items-center space-x-3">
              <Phone className="h-8 w-8" />
              <div>
                <h3 className="text-2xl font-bold">Medical Emergency?</h3>
                <p className="text-red-100">Don't wait - call now!</p>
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
    </div>
  );
}

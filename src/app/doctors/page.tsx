import { Metadata } from 'next';
import DoctorCard from '@/components/DoctorCard';
import { Search, Filter, Star } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Our Doctors - Expert Pediatricians | LuvKush Children\'s Hospital',
  description: 'Meet our team of experienced pediatricians and specialists at LuvKush Children\'s Hospital. Expert doctors dedicated to your child\'s health and well-being.',
  keywords: 'pediatricians, doctors, specialists, child doctor, pediatric care, Surendranagar, medical team',
};

export default function DoctorsPage() {
  const doctors = [
    {
      id: 'dr-sharma',
      name: 'Rajesh Sharma',
      specialization: 'General Pediatrics',
      qualification: 'MD Pediatrics, DCH',
      experience: '15+ years',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      rating: 4.9,
      patients: 1200,
      description: 'Expert in general pediatric care with special focus on preventive medicine and child development. Dr. Sharma has extensive experience in managing common childhood illnesses and developmental concerns.',
      education: 'MD Pediatrics from AIIMS Delhi, DCH from Mumbai',
      languages: ['Hindi', 'English', 'Gujarati'],
      consultationFee: '₹500',
      availability: 'Mon-Sat: 9 AM - 6 PM'
    },
    {
      id: 'dr-patel',
      name: 'Priya Patel',
      specialization: 'Neonatology',
      qualification: 'MD Neonatology, DM Neonatology',
      experience: '12+ years',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      rating: 4.8,
      patients: 800,
      description: 'Specialized in neonatal intensive care and premature baby management. Dr. Patel leads our NICU team and has saved countless premature babies.',
      education: 'MD Neonatology from PGI Chandigarh, DM Neonatology from AIIMS',
      languages: ['Hindi', 'English', 'Gujarati'],
      consultationFee: '₹600',
      availability: 'Mon-Fri: 8 AM - 8 PM, Sat: 9 AM - 2 PM'
    },
    {
      id: 'dr-singh',
      name: 'Amit Singh',
      specialization: 'Pediatric Surgery',
      qualification: 'MS Pediatric Surgery, MCh',
      experience: '10+ years',
      image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      rating: 4.9,
      patients: 600,
      description: 'Expert in minimally invasive pediatric surgeries and emergency procedures. Dr. Singh specializes in laparoscopic surgeries for children.',
      education: 'MS Pediatric Surgery from AIIMS Delhi, MCh from Mumbai',
      languages: ['Hindi', 'English', 'Punjabi'],
      consultationFee: '₹700',
      availability: 'Mon-Sat: 10 AM - 7 PM'
    },
    {
      id: 'dr-gupta',
      name: 'Sunita Gupta',
      specialization: 'Child Psychology',
      qualification: 'PhD Child Psychology, MPhil',
      experience: '8+ years',
      image: 'https://images.unsplash.com/photo-1594824388852-7b0b9c5b5b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      rating: 4.7,
      patients: 400,
      description: 'Specialized in child psychology and behavioral therapy. Dr. Gupta helps children with developmental delays, learning disabilities, and behavioral issues.',
      education: 'PhD Child Psychology from Delhi University, MPhil Psychology',
      languages: ['Hindi', 'English', 'Gujarati'],
      consultationFee: '₹400',
      availability: 'Mon-Fri: 2 PM - 6 PM, Sat: 10 AM - 4 PM'
    },
    {
      id: 'dr-joshi',
      name: 'Vikram Joshi',
      specialization: 'Nutrition & Growth',
      qualification: 'MD Pediatrics, Diploma Nutrition',
      experience: '6+ years',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      rating: 4.6,
      patients: 300,
      description: 'Expert in pediatric nutrition and growth disorders. Dr. Joshi specializes in managing malnutrition, obesity, and growth-related concerns in children.',
      education: 'MD Pediatrics from Gujarat University, Diploma in Clinical Nutrition',
      languages: ['Hindi', 'English', 'Gujarati'],
      consultationFee: '₹450',
      availability: 'Mon-Sat: 11 AM - 5 PM'
    },
    {
      id: 'dr-mehta',
      name: 'Kavita Mehta',
      specialization: 'Pediatric Cardiology',
      qualification: 'MD Pediatrics, DM Cardiology',
      experience: '9+ years',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      rating: 4.8,
      patients: 500,
      description: 'Specialized in pediatric cardiology and congenital heart defects. Dr. Mehta provides comprehensive cardiac care for children with heart conditions.',
      education: 'MD Pediatrics from AIIMS, DM Cardiology from PGI Chandigarh',
      languages: ['Hindi', 'English', 'Gujarati'],
      consultationFee: '₹650',
      availability: 'Mon-Fri: 9 AM - 5 PM, Sat: 9 AM - 1 PM'
    }
  ];

  const specializations = [
    'All Specializations',
    'General Pediatrics',
    'Neonatology',
    'Pediatric Surgery',
    'Child Psychology',
    'Nutrition & Growth',
    'Pediatric Cardiology'
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-pink-lighter text-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold font-display mb-6">
              Our Expert Doctors
            </h1>
            <p className="text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto">
              Meet our team of experienced pediatricians and specialists who are dedicated 
              to providing the best possible care for your child.
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search doctors by name or specialization..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Filter className="h-5 w-5 text-gray-600" />
                <span className="text-gray-700 font-medium">Filter by:</span>
              </div>
              <select className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                {specializations.map((spec) => (
                  <option key={spec} value={spec}>{spec}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Medical Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our doctors are highly qualified, experienced, and passionate about providing 
              exceptional pediatric care. Each member of our team brings unique expertise 
              and a commitment to your child's well-being.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {doctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        </div>
      </section>

      {/* Doctor Details Modal/Expanded View */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Detailed Doctor Profiles
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Learn more about our doctors' qualifications, experience, and areas of expertise.
            </p>
          </div>

          <div className="space-y-12">
            {doctors.map((doctor, index) => (
              <div key={doctor.id} className="card">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-1">
                    <div className="relative mb-6">
                      <img
                        src={doctor.image}
                        alt={`Dr. ${doctor.name}`}
                        className="w-full h-64 lg:h-80 object-cover rounded-lg"
                      />
                      <div className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg">
                        <Star className="h-5 w-5 text-yellow-400 fill-current" />
                      </div>
                    </div>
                    <div className="text-center">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                        Dr. {doctor.name}
                      </h3>
                      <p className="text-primary-600 font-medium text-lg mb-2">
                        {doctor.specialization}
                      </p>
                      <p className="text-gray-600 mb-4">{doctor.qualification}</p>
                      <div className="flex items-center justify-center space-x-1 mb-4">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-5 w-5 ${
                              i < Math.floor(doctor.rating)
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                        <span className="text-sm text-gray-600 ml-2">({doctor.rating})</span>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-2">
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-2">About</h4>
                        <p className="text-gray-600 leading-relaxed">{doctor.description}</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="text-lg font-semibold text-gray-900 mb-2">Education</h4>
                          <p className="text-gray-600">{doctor.education}</p>
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-gray-900 mb-2">Experience</h4>
                          <p className="text-gray-600">{doctor.experience}</p>
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-gray-900 mb-2">Languages</h4>
                          <p className="text-gray-600">{doctor.languages.join(', ')}</p>
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-gray-900 mb-2">Consultation Fee</h4>
                          <p className="text-gray-600">{doctor.consultationFee}</p>
                        </div>
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-2">Availability</h4>
                        <p className="text-gray-600">{doctor.availability}</p>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <a
                          href={`/appointment?doctor=${doctor.id}`}
                          className="btn-primary flex-1 text-center"
                        >
                          Book Appointment
                        </a>
                        <a
                          href={`https://wa.me/919876543210?text=Hi, I would like to book an appointment with Dr. ${doctor.name}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary flex-1 text-center"
                        >
                          WhatsApp Booking
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Can't Find the Right Doctor?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto">
            Our team is here to help you find the perfect doctor for your child's needs. 
            Contact us and we'll guide you to the right specialist.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="btn-primary bg-white text-primary-600 hover:bg-gray-50"
            >
              Contact Us
            </a>
            <a
              href="tel:+919876543210"
              className="btn-secondary border-white text-white hover:bg-white hover:text-primary-600"
            >
              Call Now: +91 98765 43210
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

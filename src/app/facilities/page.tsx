import { Metadata } from 'next';
import Image from 'next/image';
import { 
  Baby, 
  Shield, 
  Car, 
  Pill, 
  Users, 
  Heart,
  Star,
  CheckCircle,
  MapPin,
  Clock
} from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Our Facilities - LuvKush Children\'s Hospital | Modern Healthcare Infrastructure',
  description: 'Explore our state-of-the-art facilities including NICU, ambulance services, pharmacy, waiting areas, and play areas designed for children.',
  keywords: 'hospital facilities, NICU, ambulance, pharmacy, waiting area, play area, modern infrastructure, child-friendly',
};

export default function FacilitiesPage() {
  const facilities = [
    {
      id: 'nicu',
      title: 'Neonatal Intensive Care Unit (NICU)',
      description: 'State-of-the-art NICU with advanced life support systems, incubators, and monitoring equipment for premature and critically ill newborns.',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: Baby,
      features: [
        'Advanced incubators and warmers',
        'Respiratory support systems',
        'Continuous monitoring equipment',
        '24/7 neonatal specialist coverage',
        'Family-centered care approach',
        'Infection control measures'
      ],
      capacity: '12 beds',
      availability: '24/7'
    },
    {
      id: 'ambulance',
      title: 'Ambulance Services',
      description: 'Fully equipped pediatric ambulances with life support systems and trained paramedics for emergency transport.',
      image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: Car,
      features: [
        'Pediatric life support equipment',
        'Trained paramedic team',
        'GPS tracking system',
        'Emergency communication',
        'Rapid response capability',
        'Family transport options'
      ],
      capacity: '3 ambulances',
      availability: '24/7'
    },
    {
      id: 'pharmacy',
      title: 'In-House Pharmacy',
      description: 'Well-stocked pharmacy with pediatric medications, vaccines, and health supplements available on-site.',
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: Pill,
      features: [
        'Pediatric-specific medications',
        'Vaccines and immunizations',
        'Health supplements',
        'Prescription services',
        'Medication counseling',
        'Emergency medication supply'
      ],
      capacity: '1000+ medicines',
      availability: 'Mon-Sat: 8 AM - 8 PM'
    },
    {
      id: 'waiting-area',
      title: 'Child-Friendly Waiting Area',
      description: 'Spacious waiting areas designed specifically for children with play zones, comfortable seating, and entertainment.',
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: Users,
      features: [
        'Colorful and engaging design',
        'Play zones and toys',
        'Comfortable seating',
        'Entertainment systems',
        'Clean and hygienic environment',
        'Family-friendly facilities'
      ],
      capacity: '50+ families',
      availability: 'During hospital hours'
    },
    {
      id: 'play-area',
      title: 'Therapeutic Play Area',
      description: 'Dedicated play therapy areas with age-appropriate toys and activities to help children feel comfortable.',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: Heart,
      features: [
        'Age-appropriate toys and games',
        'Therapeutic play equipment',
        'Supervised play sessions',
        'Educational activities',
        'Social interaction spaces',
        'Child development support'
      ],
      capacity: '20 children',
      availability: 'Mon-Sat: 9 AM - 6 PM'
    },
    {
      id: 'emergency',
      title: 'Emergency Department',
      description: 'Fully equipped emergency department with dedicated pediatric emergency care facilities.',
      image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: Shield,
      features: [
        'Pediatric emergency equipment',
        'Trauma care facilities',
        'Critical care support',
        'Emergency surgery capabilities',
        'Rapid response team',
        'Family support services'
      ],
      capacity: '6 emergency beds',
      availability: '24/7'
    }
  ];

  const amenities = [
    {
      title: 'Parking Facility',
      description: 'Ample parking space for patients and visitors',
      icon: Car
    },
    {
      title: 'Cafeteria',
      description: 'Clean cafeteria with healthy food options',
      icon: Heart
    },
    {
      title: 'Prayer Room',
      description: 'Peaceful prayer room for all faiths',
      icon: Star
    },
    {
      title: 'WiFi Access',
      description: 'Free WiFi throughout the hospital',
      icon: Shield
    },
    {
      title: 'Wheelchair Access',
      description: 'Wheelchair accessible throughout the facility',
      icon: Users
    },
    {
      title: 'ATM Facility',
      description: 'ATM machine for easy cash access',
      icon: Pill
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-pink-lighter text-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold font-display mb-6">
              Our Facilities
            </h1>
            <p className="text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto">
              State-of-the-art facilities designed specifically for children, 
              providing comfort, safety, and the best possible healthcare environment.
            </p>
          </div>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Healthcare Facilities
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Modern, child-friendly facilities equipped with the latest technology 
              and designed with your child's comfort in mind.
            </p>
          </div>

          <div className="space-y-16">
            {facilities.map((facility, index) => (
              <div key={facility.id} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className="relative">
                    <Image
                      src={facility.image}
                      alt={facility.title}
                      width={600}
                      height={400}
                      className="rounded-2xl shadow-2xl w-full h-80 object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-white rounded-full p-3 shadow-lg">
                      <facility.icon className="h-6 w-6 text-primary-600" />
                    </div>
                  </div>
                </div>

                <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-3xl font-bold text-gray-900 mb-4">{facility.title}</h3>
                      <p className="text-lg text-gray-600 leading-relaxed">{facility.description}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-primary-50 rounded-lg p-4">
                        <div className="flex items-center space-x-2 mb-2">
                          <Users className="h-5 w-5 text-primary-600" />
                          <span className="font-semibold text-gray-900">Capacity</span>
                        </div>
                        <p className="text-gray-600">{facility.capacity}</p>
                      </div>
                      <div className="bg-primary-50 rounded-lg p-4">
                        <div className="flex items-center space-x-2 mb-2">
                          <Clock className="h-5 w-5 text-primary-600" />
                          <span className="font-semibold text-gray-900">Availability</span>
                        </div>
                        <p className="text-gray-600">{facility.availability}</p>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Key Features:</h4>
                      <ul className="space-y-2">
                        {facility.features.map((feature, i) => (
                          <li key={i} className="flex items-center text-gray-600">
                            <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Amenities */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Additional Amenities
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Additional facilities and amenities to make your visit comfortable and convenient.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {amenities.map((amenity, index) => (
              <div key={index} className="card text-center group hover:scale-105 transition-transform duration-300">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-600 transition-colors duration-300">
                  <amenity.icon className="h-6 w-6 text-primary-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{amenity.title}</h3>
                <p className="text-gray-600 text-sm">{amenity.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facility Highlights */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Our Facilities Stand Out
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our facilities are designed with children and families in mind, 
              providing the best possible healthcare experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Child-Safe Design</h3>
              <p className="text-gray-600">
                Every facility is designed with child safety as the top priority, 
                featuring rounded corners, safe materials, and child-friendly layouts.
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Comfort & Care</h3>
              <p className="text-gray-600">
                Our facilities prioritize comfort and reduce anxiety through 
                colorful designs, play areas, and family-centered care approaches.
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Modern Technology</h3>
              <p className="text-gray-600">
                State-of-the-art medical equipment and technology ensure accurate 
                diagnosis and effective treatment for your child.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Location & Access */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Location & Access
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Conveniently located with easy access and ample parking facilities.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="card">
                <div className="flex items-start space-x-4 mb-6">
                  <MapPin className="h-8 w-8 text-primary-600 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Hospital Location</h3>
                    <p className="text-gray-600 mb-4">
                      Easily accessible location in the heart of Surendranagar
                    </p>
                    <div className="space-y-3 text-sm">
                      <div>
                        <p className="font-semibold text-gray-900">Address:</p>
                        <p className="text-gray-600">Near Railway Station, Surendranagar, Gujarat 363001</p>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Landmarks:</p>
                        <p className="text-gray-600">Near Railway Station, Close to Bus Stand</p>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Parking:</p>
                        <p className="text-gray-600">Free parking available for patients and visitors</p>
                      </div>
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
            Experience Our Facilities
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto">
            Visit our hospital to see our world-class facilities and experience 
            the child-friendly environment we've created.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/appointment" className="btn-primary bg-white text-primary-600 hover:bg-gray-50">
              <Clock className="h-5 w-5 mr-2" />
              Book a Visit
            </Link>
            <Link href="/contact" className="btn-secondary border-white text-white hover:bg-white hover:text-primary-600">
              <MapPin className="h-5 w-5 mr-2" />
              Get Directions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

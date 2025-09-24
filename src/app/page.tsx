import Hero from "@/components/Hero";
import DoctorCard from "@/components/DoctorCard";
import ServiceCard from "@/components/ServiceCard";
import TestimonialCard from "@/components/TestimonialCard";
import { 
  Heart, 
  Shield, 
  Users, 
  Stethoscope, 
  Baby, 
  Syringe, 
  Activity,
  Star,
  Phone,
  Calendar,
  MapPin,
  Clock
} from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  // Sample data for doctors
  const featuredDoctors = [
    {
      id: 'dr-sharma',
      name: 'Rajesh Sharma',
      specialization: 'General Pediatrics',
      qualification: 'MD Pediatrics',
      experience: '15+ years',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      rating: 4.9,
      patients: 1200,
      description: 'Expert in general pediatric care with special focus on preventive medicine and child development.'
    },
    {
      id: 'dr-patel',
      name: 'Priya Patel',
      specialization: 'Neonatology',
      qualification: 'MD Neonatology',
      experience: '12+ years',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      rating: 4.8,
      patients: 800,
      description: 'Specialized in neonatal intensive care and premature baby management.'
    },
    {
      id: 'dr-singh',
      name: 'Amit Singh',
      specialization: 'Pediatric Surgery',
      qualification: 'MS Pediatric Surgery',
      experience: '10+ years',
      image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      rating: 4.9,
      patients: 600,
      description: 'Expert in minimally invasive pediatric surgeries and emergency procedures.'
    }
  ];

  // Sample data for specialties
  const specialties = [
    {
      id: 'general-pediatrics',
      title: 'General Pediatrics',
      description: 'Comprehensive healthcare for children from birth to adolescence',
      icon: Stethoscope,
      features: ['Well-child checkups', 'Growth monitoring', 'Developmental assessments', 'Preventive care'],
      color: 'bg-blue-500'
    },
    {
      id: 'neonatology',
      title: 'Neonatology (NICU)',
      description: 'Specialized care for newborns and premature babies',
      icon: Baby,
      features: ['24/7 NICU care', 'Premature baby care', 'Respiratory support', 'Feeding assistance'],
      color: 'bg-pink-500'
    },
    {
      id: 'vaccination',
      title: 'Vaccination',
      description: 'Complete immunization schedule for all age groups',
      icon: Syringe,
      features: ['All vaccines available', 'Immunization schedule', 'Travel vaccines', 'Adult vaccines'],
      color: 'bg-green-500'
    },
    {
      id: 'pediatric-surgery',
      title: 'Child Surgery',
      description: 'Minimally invasive surgical procedures for children',
      icon: Activity,
      features: ['Laparoscopic surgery', 'Emergency surgery', 'Day care procedures', 'Post-op care'],
      color: 'bg-purple-500'
    }
  ];

  // Sample testimonials
  const testimonials = [
    {
      id: '1',
      name: 'Priya Mehta',
      childName: 'Arjun',
      rating: 5,
      text: 'Dr. Sharma and his team provided excellent care for my son. The hospital environment is so child-friendly that Arjun actually looks forward to his visits!',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
      location: 'Surendranagar'
    },
    {
      id: '2',
      name: 'Rajesh Kumar',
      childName: 'Kavya',
      rating: 5,
      text: 'The NICU team saved my premature daughter\'s life. Their expertise and care gave us hope during the most difficult time. We are forever grateful.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
      location: 'Wadhwan'
    },
    {
      id: '3',
      name: 'Sunita Patel',
      childName: 'Rohan',
      rating: 5,
      text: 'Professional, caring, and child-friendly. The vaccination process was smooth and my son didn\'t cry at all. Highly recommended!',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
      location: 'Dhrangadhra'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* About Hospital Preview */}
      <section className="py-20 bg-pink-lighter">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Choose LuvKush Children's Hospital?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We are committed to providing the highest quality pediatric care with compassion, 
              expertise, and state-of-the-art facilities designed specifically for children.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Child-Friendly Care</h3>
              <p className="text-gray-600">
                Our environment is designed to make children feel comfortable and safe, 
                reducing anxiety and promoting healing.
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Expert Medical Team</h3>
              <p className="text-gray-600">
                Our experienced pediatricians and specialists are dedicated to providing 
                the best possible care for your child.
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Family-Centered Approach</h3>
              <p className="text-gray-600">
                We involve families in the care process and provide support throughout 
                your child's healthcare journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Specialties Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Specialties
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive pediatric care across all specialties, ensuring your child receives 
              the best possible treatment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {specialties.map((specialty) => (
              <ServiceCard key={specialty.id} service={specialty} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/departments" className="btn-primary">
              View All Departments
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Doctors */}
      <section className="py-20 bg-purple-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Expert Doctors
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our team of experienced pediatricians and specialists is dedicated to providing 
              exceptional care for your child.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredDoctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/doctors" className="btn-primary">
              View All Doctors
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              What Parents Say
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hear from families who have trusted us with their children's healthcare.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/testimonials" className="btn-primary">
              Read More Testimonials
            </Link>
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
                <h3 className="text-2xl font-bold">Emergency Hotline</h3>
                <p className="text-red-100">Available 24/7</p>
              </div>
            </div>
            <div className="text-3xl font-bold">+91 98765 43210</div>
            <Link href="/appointment" className="btn-emergency bg-white text-red-600 hover:bg-gray-50">
              <Calendar className="h-5 w-5 mr-2" />
              Book Emergency Appointment
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <MapPin className="h-8 w-8 text-primary-400 mb-3" />
              <h3 className="text-xl font-bold mb-2">Location</h3>
              <p className="text-gray-300">
                Near Railway Station<br />
                Surendranagar, Gujarat 363001
              </p>
            </div>
            <div className="flex flex-col items-center">
              <Clock className="h-8 w-8 text-primary-400 mb-3" />
              <h3 className="text-xl font-bold mb-2">Hours</h3>
              <p className="text-gray-300">
                Mon - Sat: 9:00 AM - 8:00 PM<br />
                Sunday: 9:00 AM - 2:00 PM<br />
                Emergency: 24/7
              </p>
            </div>
            <div className="flex flex-col items-center">
              <Phone className="h-8 w-8 text-primary-400 mb-3" />
              <h3 className="text-xl font-bold mb-2">Contact</h3>
              <p className="text-gray-300">
                Emergency: +91 98765 43210<br />
                Reception: +91 2752 123456<br />
                info@luvkushhospital.com
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
import { Metadata } from 'next';
import TestimonialCard from '@/components/TestimonialCard';
import { Star, Quote, Heart, Users, CheckCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Testimonials - LuvKush Children\'s Hospital | Parent Reviews & Experiences',
  description: 'Read heartfelt testimonials from parents who have trusted LuvKush Children\'s Hospital for their child\'s healthcare. Real experiences from real families.',
  keywords: 'testimonials, parent reviews, hospital reviews, patient experiences, pediatric care reviews, Surendranagar',
};

export default function TestimonialsPage() {
  const testimonials = [
    {
      id: '1',
      name: 'Priya Mehta',
      childName: 'Arjun',
      rating: 5,
      text: 'Dr. Sharma and his team provided excellent care for my son. The hospital environment is so child-friendly that Arjun actually looks forward to his visits! The staff is incredibly patient and understanding.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
      location: 'Surendranagar',
      date: '2 weeks ago',
      service: 'General Pediatrics'
    },
    {
      id: '2',
      name: 'Rajesh Kumar',
      childName: 'Kavya',
      rating: 5,
      text: 'The NICU team saved my premature daughter\'s life. Their expertise and care gave us hope during the most difficult time. We are forever grateful for their dedication and compassion.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
      location: 'Wadhwan',
      date: '1 month ago',
      service: 'NICU Care'
    },
    {
      id: '3',
      name: 'Sunita Patel',
      childName: 'Rohan',
      rating: 5,
      text: 'Professional, caring, and child-friendly. The vaccination process was smooth and my son didn\'t cry at all. The play area kept him engaged while we waited. Highly recommended!',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
      location: 'Dhrangadhra',
      date: '3 weeks ago',
      service: 'Vaccination'
    },
    {
      id: '4',
      name: 'Amit Shah',
      childName: 'Isha',
      rating: 5,
      text: 'Dr. Patel\'s expertise in pediatric surgery is remarkable. The entire process was handled with such care and precision. Isha recovered quickly and the follow-up care was excellent.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
      location: 'Surendranagar',
      date: '2 months ago',
      service: 'Pediatric Surgery'
    },
    {
      id: '5',
      name: 'Kavita Desai',
      childName: 'Rahul',
      rating: 5,
      text: 'The emergency care team was amazing. When Rahul had a high fever at night, they responded immediately and provided excellent care. The 24/7 availability gives us peace of mind.',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
      location: 'Halvad',
      date: '1 week ago',
      service: 'Emergency Care'
    },
    {
      id: '6',
      name: 'Vikram Joshi',
      childName: 'Ananya',
      rating: 5,
      text: 'Dr. Gupta\'s counseling sessions helped Ananya overcome her anxiety about medical visits. The child psychology department is doing wonderful work. Thank you for making healthcare less scary for children.',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
      location: 'Maliya',
      date: '3 weeks ago',
      service: 'Child Psychology'
    },
    {
      id: '7',
      name: 'Meera Bhatt',
      childName: 'Krish',
      rating: 5,
      text: 'The nutrition counseling helped us understand Krish\'s dietary needs better. The team provided practical advice that we could easily implement at home. His growth has improved significantly.',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
      location: 'Surendranagar',
      date: '1 month ago',
      service: 'Nutrition Counseling'
    },
    {
      id: '8',
      name: 'Suresh Patel',
      childName: 'Diya',
      rating: 5,
      text: 'The cardiology department provided excellent care for Diya\'s heart condition. Dr. Mehta\'s expertise and the modern equipment gave us confidence in the treatment. Highly professional team.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
      location: 'Wadhwan',
      date: '2 months ago',
      service: 'Pediatric Cardiology'
    },
    {
      id: '9',
      name: 'Neha Sharma',
      childName: 'Vivaan',
      rating: 5,
      text: 'The vaccination center is so well-organized. The staff made sure Vivaan was comfortable throughout the process. The play area and child-friendly environment made the visit enjoyable.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
      location: 'Dhrangadhra',
      date: '2 weeks ago',
      service: 'Vaccination'
    }
  ];

  const stats = [
    { number: '500+', label: 'Happy Families' },
    { number: '4.9/5', label: 'Average Rating' },
    { number: '98%', label: 'Would Recommend' },
    { number: '24/7', label: 'Emergency Care' }
  ];

  const reviewCategories = [
    {
      title: 'General Pediatrics',
      count: 45,
      rating: 4.9
    },
    {
      title: 'NICU Care',
      count: 32,
      rating: 4.8
    },
    {
      title: 'Emergency Care',
      count: 28,
      rating: 4.9
    },
    {
      title: 'Vaccination',
      count: 67,
      rating: 4.9
    },
    {
      title: 'Pediatric Surgery',
      count: 15,
      rating: 4.8
    },
    {
      title: 'Child Psychology',
      count: 23,
      rating: 4.7
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-pink-lighter text-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold font-display mb-6">
              Parent Testimonials
            </h1>
            <p className="text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto">
              Hear from families who have trusted us with their children's healthcare. 
              Real experiences from real parents.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-primary-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              What Parents Say About Us
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Read heartfelt testimonials from families who have experienced our care 
              and seen the difference we make in children's lives.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* Service Reviews */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Reviews by Service
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how parents rate our different services and departments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviewCategories.map((category, index) => (
              <div key={index} className="card">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">{category.title}</h3>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium text-gray-600">{category.rating}</span>
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-4">{category.count} reviews</p>
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < Math.floor(category.rating)
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Parents Choose Us */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Parents Choose LuvKush Children's Hospital
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Based on parent feedback, here are the key reasons families trust us 
              with their children's healthcare.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Child-Friendly Environment</h3>
              <p className="text-gray-600">
                Parents consistently praise our child-friendly design, colorful decor, 
                and play areas that make healthcare visits enjoyable for children.
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Expert Medical Team</h3>
              <p className="text-gray-600">
                Our experienced pediatricians and specialists receive high praise 
                for their expertise, patience, and compassionate care.
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Comprehensive Care</h3>
              <p className="text-gray-600">
                Families appreciate our comprehensive approach, from preventive care 
                to emergency services, all under one roof.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Video Testimonials
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Watch parents share their experiences in their own words.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative">
              <div className="aspect-w-16 aspect-h-9">
                <iframe
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                  title="Parent Testimonial - Priya Mehta"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="rounded-lg shadow-lg w-full h-64"
                ></iframe>
              </div>
              <div className="mt-4 text-center">
                <h3 className="font-semibold text-gray-900">Priya Mehta</h3>
                <p className="text-sm text-gray-600">Mother of Arjun</p>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-w-16 aspect-h-9">
                <iframe
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                  title="Parent Testimonial - Rajesh Kumar"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="rounded-lg shadow-lg w-full h-64"
                ></iframe>
              </div>
              <div className="mt-4 text-center">
                <h3 className="font-semibold text-gray-900">Rajesh Kumar</h3>
                <p className="text-sm text-gray-600">Father of Kavya</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Join Our Happy Families
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto">
            Experience the same quality care that has made hundreds of families 
            choose LuvKush Children's Hospital for their children's healthcare.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/appointment"
              className="btn-primary bg-white text-primary-600 hover:bg-gray-50"
            >
              <Heart className="h-5 w-5 mr-2" />
              Book Appointment
            </a>
            <a
              href="/contact"
              className="btn-secondary border-white text-white hover:bg-white hover:text-primary-600"
            >
              <Users className="h-5 w-5 mr-2" />
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

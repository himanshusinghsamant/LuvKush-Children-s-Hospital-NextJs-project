import { Metadata } from 'next';
import Image from 'next/image';
import { Heart, Shield, Users, Award, Target, Eye, CheckCircle, Star } from 'lucide-react';
import Link from 'next/link';
import TestimonialsSection from '@/components/TestimonialsSection';

export const metadata: Metadata = {
  title: 'About Us - LuvKush Children\'s Hospital | Our Story & Mission',
  description: 'Learn about LuvKush Children\'s Hospital story, mission, vision, and why we are the trusted choice for pediatric care in Surendranagar, Gujarat.',
  keywords: 'about us, hospital story, mission, vision, pediatric care, Surendranagar, child-friendly hospital',
};

export default function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: 'Compassion',
      description: 'We treat every child with love, care, and understanding, making them feel safe and comfortable.'
    },
    {
      icon: Shield,
      title: 'Safety',
      description: 'Your child\'s safety is our top priority. We maintain the highest standards of medical care and hygiene.'
    },
    {
      icon: Users,
      title: 'Family-Centered Care',
      description: 'We involve families in the care process and provide support throughout the healthcare journey.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for excellence in everything we do, from medical care to patient experience.'
    }
  ];

  const achievements = [
    { number: '500+', label: 'Happy Families' },
    { number: '15+', label: 'Expert Doctors' },
    { number: '5+', label: 'Years of Service' },
    { number: '24/7', label: 'Emergency Care' },
    { number: '100%', label: 'Child-Friendly Environment' },
    { number: '50+', label: 'Medical Procedures' }
  ];

  const teamMembers = [
    {
      name: 'Dr. Rajesh Sharma',
      position: 'Chief Medical Officer',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      experience: '15+ years',
      specialization: 'General Pediatrics'
    },
    {
      name: 'Dr. Priya Patel',
      position: 'Head of Neonatology',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      experience: '12+ years',
      specialization: 'Neonatology'
    },
    {
      name: 'Dr. Amit Singh',
      position: 'Chief Surgeon',
      image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      experience: '10+ years',
      specialization: 'Pediatric Surgery'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-pink-lighter text-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold font-display mb-6">
              About LuvKush Children's Hospital
            </h1>
            <p className="text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto">
              Caring for Little Smiles with Big Hearts - Our commitment to providing 
              exceptional pediatric care in Surendranagar, Gujarat.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Founded in 2019, LuvKush Children's Hospital was born from a simple yet powerful vision: 
                  to create a healthcare facility where children feel safe, parents feel confident, and 
                  medical care meets the highest standards of excellence.
                </p>
                <p>
                  Our founders, Dr. Rajesh Sharma and Dr. Priya Patel, recognized the need for specialized 
                  pediatric care in Surendranagar and surrounding areas. They envisioned a hospital that 
                  would not only provide world-class medical treatment but also create an environment 
                  that reduces anxiety and promotes healing for young patients.
                </p>
                <p>
                  Today, we are proud to serve hundreds of families across Gujarat, offering comprehensive 
                  pediatric care with state-of-the-art facilities, expert medical professionals, and a 
                  child-friendly approach that makes healthcare visits a positive experience.
                </p>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Children's Hospital Interior"
                width={600}
                height={400}
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-purple-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="card text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To provide exceptional, compassionate, and comprehensive pediatric healthcare that 
                promotes the physical, emotional, and developmental well-being of every child we serve. 
                We are committed to creating a healing environment where children feel safe, families 
                feel supported, and medical excellence is the standard.
              </p>
            </div>

            <div className="card text-center">
              <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Eye className="h-8 w-8 text-secondary-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be the leading pediatric healthcare provider in Gujarat, recognized for our 
                innovative approach to child healthcare, exceptional medical outcomes, and unwavering 
                commitment to creating a world where every child has access to the best possible 
                medical care in a nurturing environment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These values guide everything we do and shape our commitment to providing 
              the best possible care for your child.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="card text-center group hover:scale-105 transition-transform duration-300">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-600 transition-colors duration-300">
                  <value.icon className="h-8 w-8 text-primary-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-mint-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Choose LuvKush Children's Hospital?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We are committed to providing the highest quality pediatric care with compassion, 
              expertise, and state-of-the-art facilities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <CheckCircle className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Child-Friendly Environment</h3>
                  <p className="text-gray-600">
                    Our hospital is designed specifically for children, with colorful decor, 
                    play areas, and a welcoming atmosphere that reduces anxiety.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <CheckCircle className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Expert Medical Team</h3>
                  <p className="text-gray-600">
                    Our experienced pediatricians and specialists are dedicated to providing 
                    the best possible care for your child.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <CheckCircle className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">State-of-the-Art NICU</h3>
                  <p className="text-gray-600">
                    Our Neonatal Intensive Care Unit is equipped with the latest technology 
                    to care for premature and critically ill newborns.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <CheckCircle className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">24/7 Emergency Care</h3>
                  <p className="text-gray-600">
                    We provide round-the-clock emergency services to ensure your child 
                    receives immediate care when needed.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Child-friendly hospital environment"
                width={600}
                height={400}
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Leadership Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Meet the experienced medical professionals who lead our commitment to 
              exceptional pediatric care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="card text-center group hover:scale-105 transition-transform duration-300">
                <div className="relative mb-6">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={200}
                    height={200}
                    className="w-32 h-32 rounded-full mx-auto object-cover"
                  />
                  <div className="absolute -bottom-2 -right-2 bg-primary-600 text-white rounded-full p-2">
                    <Star className="h-4 w-4" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-primary-600 font-medium mb-2">{member.position}</p>
                <p className="text-sm text-gray-600 mb-2">{member.specialization}</p>
                <p className="text-sm text-gray-500">{member.experience}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Achievements
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Numbers that reflect our commitment to excellence and the trust 
              families place in us.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-primary-600 mb-2">
                  {achievement.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {achievement.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* Call to Action */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Experience Our Care?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto">
            Join hundreds of families who trust LuvKush Children's Hospital for their 
            child's healthcare needs. Book an appointment today and experience the difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/appointment" className="btn-primary bg-white text-primary-600 hover:bg-gray-50">
              Book Appointment
            </Link>
            <Link href="/contact" className="btn-secondary border-white text-white hover:bg-white hover:text-primary-600">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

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
  Phone
} from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Departments & Specialties - LuvKush Children\'s Hospital | Expert Pediatric Care',
  description: 'Explore our comprehensive pediatric departments and specialties. Expert care in General Pediatrics, Neonatology, Surgery, Psychology, and more.',
  keywords: 'pediatric departments, specialties, general pediatrics, neonatology, pediatric surgery, child psychology, vaccination, NICU',
};

export default function DepartmentsPage() {
  const departments = [
    {
      id: 'general-pediatrics',
      title: 'General Pediatrics',
      description: 'Comprehensive healthcare for children from birth to adolescence, focusing on preventive care, growth monitoring, and treatment of common childhood illnesses.',
      icon: Stethoscope,
      features: [
        'Well-child checkups and routine examinations',
        'Growth and development monitoring',
        'Treatment of common childhood illnesses',
        'Preventive care and health education',
        'Immunization and vaccination guidance',
        'Nutritional counseling and feeding support'
      ],
      color: 'bg-blue-500',
      doctors: ['Dr. Rajesh Sharma', 'Dr. Vikram Joshi'],
      consultationFee: '₹500-700',
      availability: 'Mon-Sat: 9 AM - 6 PM'
    },
    {
      id: 'neonatology',
      title: 'Neonatology (NICU)',
      description: 'Specialized care for newborns, premature babies, and critically ill infants with state-of-the-art neonatal intensive care facilities.',
      icon: Baby,
      features: [
        '24/7 Neonatal Intensive Care Unit',
        'Premature baby care and management',
        'Respiratory support and ventilation',
        'Feeding assistance and nutrition support',
        'Developmental care for high-risk infants',
        'Family-centered care approach'
      ],
      color: 'bg-pink-500',
      doctors: ['Dr. Priya Patel', 'Dr. Sunita Gupta'],
      consultationFee: '₹600-800',
      availability: '24/7 Available'
    },
    {
      id: 'vaccination',
      title: 'Vaccination Center',
      description: 'Complete immunization services for all age groups with certified vaccines and expert guidance on vaccination schedules.',
      icon: Syringe,
      features: [
        'All vaccines available as per schedule',
        'Immunization schedule planning',
        'Travel vaccines and certificates',
        'Adult vaccination services',
        'Vaccine safety monitoring',
        'Post-vaccination care and guidance'
      ],
      color: 'bg-green-500',
      doctors: ['Dr. Rajesh Sharma', 'Dr. Kavita Mehta'],
      consultationFee: '₹200-500',
      availability: 'Mon-Sat: 9 AM - 5 PM'
    },
    {
      id: 'pediatric-surgery',
      title: 'Pediatric Surgery',
      description: 'Minimally invasive surgical procedures for children with expertise in laparoscopic and emergency surgeries.',
      icon: Activity,
      features: [
        'Laparoscopic and minimally invasive surgery',
        'Emergency surgical procedures',
        'Day care surgical procedures',
        'Post-operative care and monitoring',
        'Pain management for children',
        'Family counseling and support'
      ],
      color: 'bg-purple-500',
      doctors: ['Dr. Amit Singh', 'Dr. Vikram Joshi'],
      consultationFee: '₹700-1000',
      availability: 'Mon-Sat: 10 AM - 7 PM'
    },
    {
      id: 'nutrition-growth',
      title: 'Nutrition & Growth',
      description: 'Specialized care for children with nutritional concerns, growth disorders, and feeding difficulties.',
      icon: Heart,
      features: [
        'Growth assessment and monitoring',
        'Nutritional evaluation and counseling',
        'Management of malnutrition and obesity',
        'Feeding difficulties and disorders',
        'Dietary planning and meal guidance',
        'Growth hormone therapy evaluation'
      ],
      color: 'bg-orange-500',
      doctors: ['Dr. Vikram Joshi', 'Dr. Sunita Gupta'],
      consultationFee: '₹450-650',
      availability: 'Mon-Sat: 11 AM - 5 PM'
    },
    {
      id: 'emergency-trauma',
      title: 'Emergency & Trauma',
      description: '24/7 emergency care for children with dedicated pediatric emergency team and ambulance services.',
      icon: Shield,
      features: [
        '24/7 pediatric emergency services',
        'Trauma care and management',
        'Critical care for children',
        'Ambulance and transport services',
        'Emergency surgery capabilities',
        'Family support and counseling'
      ],
      color: 'bg-red-500',
      doctors: ['Dr. Amit Singh', 'Dr. Priya Patel'],
      consultationFee: '₹800-1200',
      availability: '24/7 Available'
    },
    {
      id: 'child-psychology',
      title: 'Child Psychology',
      description: 'Mental health and behavioral care for children with developmental delays, learning disabilities, and behavioral issues.',
      icon: Brain,
      features: [
        'Developmental assessment and evaluation',
        'Behavioral therapy and counseling',
        'Learning disability management',
        'Autism spectrum disorder care',
        'Family therapy and support',
        'School consultation and guidance'
      ],
      color: 'bg-indigo-500',
      doctors: ['Dr. Sunita Gupta', 'Dr. Kavita Mehta'],
      consultationFee: '₹400-600',
      availability: 'Mon-Fri: 2 PM - 6 PM'
    },
    {
      id: 'pediatric-cardiology',
      title: 'Pediatric Cardiology',
      description: 'Comprehensive cardiac care for children with congenital heart defects and acquired heart conditions.',
      icon: Heart,
      features: [
        'Congenital heart defect management',
        'Echocardiography and cardiac imaging',
        'Cardiac catheterization procedures',
        'Post-operative cardiac care',
        'Cardiac rehabilitation programs',
        'Family genetic counseling'
      ],
      color: 'bg-red-600',
      doctors: ['Dr. Kavita Mehta', 'Dr. Rajesh Sharma'],
      consultationFee: '₹650-900',
      availability: 'Mon-Fri: 9 AM - 5 PM'
    }
  ];

  const stats = [
    { number: '8+', label: 'Specialized Departments' },
    { number: '15+', label: 'Expert Doctors' },
    { number: '500+', label: 'Patients Treated Monthly' },
    { number: '24/7', label: 'Emergency Services' },
    { number: '100%', label: 'Child-Friendly Environment' },
    { number: '5+', label: 'Years of Excellence' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-pink-lighter text-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold font-display mb-6">
              Our Departments & Specialties
            </h1>
            <p className="text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive pediatric care across all specialties, ensuring your child 
              receives expert treatment for every healthcare need.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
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

      {/* Departments Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Specialized Departments
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Each department is staffed with experienced specialists who are dedicated 
              to providing the highest quality care for your child.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {departments.map((department) => (
              <div key={department.id} className="card group hover:scale-105 transition-transform duration-300">
                <div className="flex items-start space-x-4 mb-6">
                  <div className={`p-3 rounded-xl ${department.color} group-hover:scale-110 transition-transform duration-300`}>
                    <department.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors mb-2">
                      {department.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{department.description}</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Services Include:</h4>
                    <ul className="space-y-2">
                      {department.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-sm text-gray-600">
                          <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Doctors:</h4>
                      <p className="text-sm text-gray-600">{department.doctors.join(', ')}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Consultation Fee:</h4>
                      <p className="text-sm text-gray-600">{department.consultationFee}</p>
                    </div>
                    <div className="md:col-span-2">
                      <h4 className="font-semibold text-gray-900 mb-1">Availability:</h4>
                      <p className="text-sm text-gray-600">{department.availability}</p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-4">
                    <Link
                      href={`/appointment?department=${department.id}`}
                      className="btn-primary flex-1 text-center"
                    >
                      <Calendar className="h-4 w-4 mr-2 inline" />
                      Book Appointment
                    </Link>
                    <Link
                      href={`/doctors?specialization=${department.title}`}
                      className="btn-secondary flex-1 text-center"
                    >
                      <Users className="h-4 w-4 mr-2 inline" />
                      View Doctors
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Departments */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Departments?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our specialized departments offer comprehensive care with modern facilities 
              and experienced medical professionals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Expert Specialists</h3>
              <p className="text-gray-600">
                Each department is led by experienced specialists with advanced training 
                and expertise in their respective fields.
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Activity className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Modern Facilities</h3>
              <p className="text-gray-600">
                State-of-the-art equipment and modern facilities ensure accurate diagnosis 
                and effective treatment for your child.
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Child-Friendly Care</h3>
              <p className="text-gray-600">
                Every department is designed to be child-friendly, reducing anxiety and 
                making healthcare visits a positive experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Need Specialized Care?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto">
            Our specialized departments are ready to provide expert care for your child. 
            Book an appointment with the right specialist today.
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

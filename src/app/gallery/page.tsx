import { Metadata } from 'next';
import Image from 'next/image';
import { Camera, Heart, Users, Star } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Gallery - LuvKush Children\'s Hospital | Hospital Photos & Facilities',
  description: 'View our hospital gallery showcasing child-friendly facilities, modern infrastructure, and the caring environment at LuvKush Children\'s Hospital.',
  keywords: 'hospital gallery, facilities photos, child-friendly environment, hospital infrastructure, Surendranagar',
};

export default function GalleryPage() {
  const galleryCategories = [
    {
      id: 'facilities',
      title: 'Hospital Facilities',
      description: 'Modern healthcare facilities designed for children'
    },
    {
      id: 'nicu',
      title: 'NICU & Critical Care',
      description: 'State-of-the-art neonatal intensive care unit'
    },
    {
      id: 'play-areas',
      title: 'Play Areas & Recreation',
      description: 'Child-friendly play areas and recreational spaces'
    },
    {
      id: 'waiting-areas',
      title: 'Waiting Areas',
      description: 'Comfortable waiting areas for families'
    },
    {
      id: 'emergency',
      title: 'Emergency Department',
      description: 'Fully equipped emergency care facilities'
    },
    {
      id: 'pharmacy',
      title: 'Pharmacy & Services',
      description: 'In-house pharmacy and support services'
    }
  ];

  const galleryImages = [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Child-friendly hospital reception area',
      category: 'facilities',
      title: 'Hospital Reception'
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Modern NICU with advanced equipment',
      category: 'nicu',
      title: 'Neonatal Intensive Care Unit'
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Colorful play area for children',
      category: 'play-areas',
      title: 'Therapeutic Play Area'
    },
    {
      id: 4,
      src: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Comfortable waiting area with toys',
      category: 'waiting-areas',
      title: 'Family Waiting Area'
    },
    {
      id: 5,
      src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Emergency department entrance',
      category: 'emergency',
      title: 'Emergency Department'
    },
    {
      id: 6,
      src: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'In-house pharmacy counter',
      category: 'pharmacy',
      title: 'Hospital Pharmacy'
    },
    {
      id: 7,
      src: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Consultation room with child-friendly decor',
      category: 'facilities',
      title: 'Consultation Room'
    },
    {
      id: 8,
      src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'NICU incubator and monitoring equipment',
      category: 'nicu',
      title: 'NICU Equipment'
    },
    {
      id: 9,
      src: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Children playing in hospital play area',
      category: 'play-areas',
      title: 'Children\'s Play Zone'
    },
    {
      id: 10,
      src: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Comfortable seating in waiting area',
      category: 'waiting-areas',
      title: 'Patient Waiting Area'
    },
    {
      id: 11,
      src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Emergency ambulance at hospital entrance',
      category: 'emergency',
      title: 'Emergency Ambulance'
    },
    {
      id: 12,
      src: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Pharmacy shelves with medications',
      category: 'pharmacy',
      title: 'Medication Storage'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-pink-lighter text-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold font-display mb-6">
              Hospital Gallery
            </h1>
            <p className="text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto">
              Take a virtual tour of our child-friendly facilities and modern 
              healthcare infrastructure designed specifically for children.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Categories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Explore Our Facilities
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Browse through different areas of our hospital to see the child-friendly 
              environment we've created.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryCategories.map((category) => (
              <div key={category.id} className="card text-center group hover:scale-105 transition-transform duration-300">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-600 transition-colors duration-300">
                  <Camera className="h-6 w-6 text-primary-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{category.title}</h3>
                <p className="text-gray-600 text-sm">{category.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Hospital Photos
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A visual journey through our modern, child-friendly healthcare facilities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryImages.map((image) => (
              <div key={image.id} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-xl shadow-lg group-hover:shadow-2xl transition-shadow duration-300">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={400}
                    height={300}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Camera className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                    <h3 className="text-white font-semibold">{image.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Virtual Tour */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Virtual Hospital Tour
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience our facilities from the comfort of your home with our 
              interactive virtual tour.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Heart className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Child-Friendly Design</h3>
                    <p className="text-gray-600">
                      Every corner of our hospital is designed with children in mind, 
                      featuring colorful decor, safe materials, and engaging spaces.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Users className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Family-Centered Care</h3>
                    <p className="text-gray-600">
                      Our facilities accommodate families with comfortable waiting areas, 
                      private consultation rooms, and spaces for family bonding.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Star className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Modern Technology</h3>
                    <p className="text-gray-600">
                      State-of-the-art medical equipment and technology ensure the best 
                      possible care for your child in a safe and comfortable environment.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-w-16 aspect-h-9">
                <iframe
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                  title="Hospital Virtual Tour"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="rounded-lg shadow-lg w-full h-64"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facility Highlights */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Key Facility Highlights
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover what makes our hospital special for children and families.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Child-Safe Environment</h3>
              <p className="text-gray-600 text-sm">
                Rounded corners, safe materials, and child-proof designs throughout
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Family Spaces</h3>
              <p className="text-gray-600 text-sm">
                Comfortable areas for families to wait and spend time together
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Modern Equipment</h3>
              <p className="text-gray-600 text-sm">
                Latest medical technology and equipment for accurate diagnosis
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Camera className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Clean & Hygienic</h3>
              <p className="text-gray-600 text-sm">
                Strict hygiene protocols and clean environment maintenance
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Visit Us in Person
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto">
            Experience our child-friendly facilities firsthand. Schedule a visit 
            to see how we've created a healing environment for children.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/appointment"
              className="btn-primary bg-white text-primary-600 hover:bg-gray-50"
            >
              <Heart className="h-5 w-5 mr-2" />
              Schedule a Visit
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

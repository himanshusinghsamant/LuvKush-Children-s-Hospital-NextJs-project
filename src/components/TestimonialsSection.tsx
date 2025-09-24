'use client';

import { useState } from 'react';
import { Star, Plus, Edit, Trash2, X, Save } from 'lucide-react';
import Image from 'next/image';

interface Testimonial {
  id: string;
  name: string;
  location: string;
  content: string;
  rating: number;
  image?: string;
}

interface TestimonialsSectionProps {
  isAdmin?: boolean;
}

const TestimonialsSection = ({ isAdmin = false }: TestimonialsSectionProps) => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([
    {
      id: '1',
      name: 'Priya Sharma',
      location: 'Surendranagar',
      content: 'The care my daughter received at LuvKush Children\'s Hospital was exceptional. The doctors were patient, understanding, and made her feel comfortable throughout her treatment.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
    },
    {
      id: '2',
      name: 'Rajesh Patel',
      location: 'Dhrangadhra',
      content: 'We are so grateful for the excellent care our son received. The NICU team was amazing and kept us informed every step of the way. Highly recommended!',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
    },
    {
      id: '3',
      name: 'Meera Singh',
      location: 'Wadhwan',
      content: 'The child-friendly environment and caring staff made our hospital stay much easier. My child actually looked forward to visiting the hospital!',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
    }
  ]);

  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newTestimonial, setNewTestimonial] = useState<Partial<Testimonial>>({
    name: '',
    location: '',
    content: '',
    rating: 5,
    image: ''
  });

  const handleAddTestimonial = () => {
    if (newTestimonial.name && newTestimonial.content && newTestimonial.location) {
      const testimonial: Testimonial = {
        id: Date.now().toString(),
        name: newTestimonial.name,
        location: newTestimonial.location,
        content: newTestimonial.content,
        rating: newTestimonial.rating || 5,
        image: newTestimonial.image || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
      };
      setTestimonials([...testimonials, testimonial]);
      setNewTestimonial({ name: '', location: '', content: '', rating: 5, image: '' });
      setIsAdding(false);
    }
  };

  const handleEditTestimonial = (id: string) => {
    const testimonial = testimonials.find(t => t.id === id);
    if (testimonial) {
      setNewTestimonial(testimonial);
      setEditingId(id);
    }
  };

  const handleSaveEdit = () => {
    if (editingId && newTestimonial.name && newTestimonial.content && newTestimonial.location) {
      setTestimonials(testimonials.map(t => 
        t.id === editingId 
          ? { ...t, ...newTestimonial } as Testimonial
          : t
      ));
      setEditingId(null);
      setNewTestimonial({ name: '', location: '', content: '', rating: 5, image: '' });
    }
  };

  const handleDeleteTestimonial = (id: string) => {
    if (confirm('Are you sure you want to delete this testimonial?')) {
      setTestimonials(testimonials.filter(t => t.id !== id));
    }
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    setNewTestimonial({ name: '', location: '', content: '', rating: 5, image: '' });
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            What Parents Say About Us
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear from the families who have trusted us with their children's care. 
            Their stories inspire us to continue providing exceptional pediatric healthcare.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="card group hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden mr-4">
                  <Image
                    src={testimonial.image || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.location}</p>
                  <div className="flex items-center mt-1">
                    {renderStars(testimonial.rating)}
                  </div>
                </div>
                {isAdmin && (
                  <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleEditTestimonial(testimonial.id)}
                      className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteTestimonial(testimonial.id)}
                      className="p-1 text-red-600 hover:bg-red-50 rounded"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
              <blockquote className="text-gray-600 italic">
                "{testimonial.content}"
              </blockquote>
            </div>
          ))}
        </div>

        {/* Add New Testimonial Form */}
        {isAdmin && (
          <div className="max-w-4xl mx-auto">
            {!isAdding && !editingId && (
              <div className="text-center">
                <button
                  onClick={() => setIsAdding(true)}
                  className="btn-primary flex items-center mx-auto"
                >
                  <Plus className="h-5 w-5 mr-2" />
                  Add New Testimonial
                </button>
              </div>
            )}

            {(isAdding || editingId) && (
              <div className="card">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-gray-900">
                    {editingId ? 'Edit Testimonial' : 'Add New Testimonial'}
                  </h3>
                  <button
                    onClick={handleCancel}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Parent Name *
                    </label>
                    <input
                      type="text"
                      value={newTestimonial.name || ''}
                      onChange={(e) => setNewTestimonial({ ...newTestimonial, name: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Enter parent's name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Location *
                    </label>
                    <input
                      type="text"
                      value={newTestimonial.location || ''}
                      onChange={(e) => setNewTestimonial({ ...newTestimonial, location: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Enter location"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Testimonial Content *
                    </label>
                    <textarea
                      value={newTestimonial.content || ''}
                      onChange={(e) => setNewTestimonial({ ...newTestimonial, content: e.target.value })}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Enter testimonial content"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Rating
                    </label>
                    <select
                      value={newTestimonial.rating || 5}
                      onChange={(e) => setNewTestimonial({ ...newTestimonial, rating: parseInt(e.target.value) })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                      <option value={5}>5 Stars</option>
                      <option value={4}>4 Stars</option>
                      <option value={3}>3 Stars</option>
                      <option value={2}>2 Stars</option>
                      <option value={1}>1 Star</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Image URL (Optional)
                    </label>
                    <input
                      type="url"
                      value={newTestimonial.image || ''}
                      onChange={(e) => setNewTestimonial({ ...newTestimonial, image: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Enter image URL"
                    />
                  </div>
                </div>

                <div className="flex justify-end space-x-4 mt-6">
                  <button
                    onClick={handleCancel}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={editingId ? handleSaveEdit : handleAddTestimonial}
                    className="btn-primary flex items-center"
                  >
                    <Save className="h-4 w-4 mr-2" />
                    {editingId ? 'Save Changes' : 'Add Testimonial'}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default TestimonialsSection;

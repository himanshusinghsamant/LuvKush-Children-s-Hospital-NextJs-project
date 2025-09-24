import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, User, ArrowRight, Heart, Shield, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Health Tips & Blog - LuvKush Children\'s Hospital | Pediatric Health Information',
  description: 'Read expert health tips and articles about pediatric care, child development, nutrition, and parenting advice from our medical professionals.',
  keywords: 'health tips, pediatric blog, child health, parenting advice, vaccination, nutrition, child development',
};

export default function BlogPage() {
  const blogPosts = [
    {
      id: 'importance-of-vaccination',
      title: 'Importance of Vaccination for Children',
      excerpt: 'Learn why vaccination is crucial for your child\'s health and how it protects them from serious diseases.',
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      author: 'Dr. Rajesh Sharma',
      date: '2024-01-15',
      readTime: '5 min read',
      category: 'Vaccination',
      featured: true
    },
    {
      id: 'boost-child-immunity',
      title: 'How to Boost Your Child\'s Immunity',
      excerpt: 'Simple and effective ways to strengthen your child\'s immune system naturally through diet and lifestyle.',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      author: 'Dr. Priya Patel',
      date: '2024-01-10',
      readTime: '7 min read',
      category: 'Nutrition',
      featured: true
    },
    {
      id: 'child-development-milestones',
      title: 'Understanding Child Development Milestones',
      excerpt: 'A comprehensive guide to tracking your child\'s development and when to seek professional help.',
      image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      author: 'Dr. Sunita Gupta',
      date: '2024-01-05',
      readTime: '6 min read',
      category: 'Development',
      featured: false
    },
    {
      id: 'healthy-eating-habits',
      title: 'Building Healthy Eating Habits in Children',
      excerpt: 'Tips for parents to encourage healthy eating habits and deal with picky eaters.',
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      author: 'Dr. Vikram Joshi',
      date: '2024-01-01',
      readTime: '8 min read',
      category: 'Nutrition',
      featured: false
    },
    {
      id: 'common-childhood-illnesses',
      title: 'Common Childhood Illnesses and Prevention',
      excerpt: 'Learn about common childhood diseases, their symptoms, and how to prevent them.',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      author: 'Dr. Amit Singh',
      date: '2023-12-28',
      readTime: '9 min read',
      category: 'Health',
      featured: false
    },
    {
      id: 'sleep-hygiene-children',
      title: 'Sleep Hygiene for Children',
      excerpt: 'Essential tips for establishing healthy sleep routines and improving your child\'s sleep quality.',
      image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      author: 'Dr. Kavita Mehta',
      date: '2023-12-25',
      readTime: '6 min read',
      category: 'Wellness',
      featured: false
    }
  ];

  const categories = [
    { name: 'All Articles', count: 6 },
    { name: 'Vaccination', count: 1 },
    { name: 'Nutrition', count: 2 },
    { name: 'Development', count: 1 },
    { name: 'Health', count: 1 },
    { name: 'Wellness', count: 1 }
  ];

  const featuredPosts = blogPosts.filter(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-pink-lighter text-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold font-display mb-6">
              Health Tips & Blog
            </h1>
            <p className="text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto">
              Expert health advice and tips from our medical professionals to help you 
              keep your child healthy and happy.
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-6 py-3 rounded-full font-medium transition-colors duration-200 ${
                  index === 0
                    ? 'bg-primary-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-primary-50 hover:text-primary-600'
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Featured Articles
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our most popular and important health tips for parents.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredPosts.map((post) => (
              <article key={post.id} className="card group hover:scale-105 transition-transform duration-300">
                <div className="relative mb-6">
                  <Image
                    src={post.image}
                    alt={post.title}
                    width={600}
                    height={300}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <div className="absolute top-4 left-4 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {post.category}
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-600">{post.excerpt}</p>

                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <User className="h-4 w-4" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{new Date(post.date).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <span>{post.readTime}</span>
                  </div>

                  <Link
                    href={`/blog/${post.id}`}
                    className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
                  >
                    Read More
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* All Articles */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              All Articles
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Browse all our health tips and expert advice articles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post) => (
              <article key={post.id} className="card group hover:scale-105 transition-transform duration-300">
                <div className="relative mb-4">
                  <Image
                    src={post.image}
                    alt={post.title}
                    width={400}
                    height={200}
                    className="w-full h-40 object-cover rounded-lg"
                  />
                  <div className="absolute top-3 left-3 bg-primary-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                    {post.category}
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-3">{post.excerpt}</p>

                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center space-x-2">
                      <span>{post.author}</span>
                      <span>•</span>
                      <span>{new Date(post.date).toLocaleDateString()}</span>
                    </div>
                    <span>{post.readTime}</span>
                  </div>

                  <Link
                    href={`/blog/${post.id}`}
                    className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium text-sm"
                  >
                    Read More
                    <ArrowRight className="h-3 w-3 ml-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Read Our Blog */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Read Our Health Blog?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get reliable, expert health information written by our medical professionals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Expert Advice</h3>
              <p className="text-gray-600">
                All articles are written by our experienced pediatricians and specialists 
                with years of clinical experience.
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Evidence-Based</h3>
              <p className="text-gray-600">
                Our health tips are based on the latest medical research and evidence-based 
                practices in pediatric care.
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Parent-Friendly</h3>
              <p className="text-gray-600">
                Information is presented in simple, easy-to-understand language that 
                parents can easily apply at home.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Stay Updated with Health Tips
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto">
            Subscribe to our newsletter and receive the latest health tips and articles 
            directly in your inbox.
          </p>
          <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:ring-2 focus:ring-white focus:outline-none"
            />
            <button className="btn-primary bg-white text-primary-600 hover:bg-gray-50">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

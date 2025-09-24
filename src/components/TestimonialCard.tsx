import Image from 'next/image';
import { Star, Quote } from 'lucide-react';

interface TestimonialCardProps {
  testimonial: {
    id: string;
    name: string;
    childName: string;
    rating: number;
    text: string;
    image: string;
    location: string;
  };
}

const TestimonialCard = ({ testimonial }: TestimonialCardProps) => {
  return (
    <div className="card group hover:scale-105 transition-transform duration-300 relative">
      <div className="absolute top-4 left-4 text-primary-200">
        <Quote className="h-8 w-8" />
      </div>
      
      <div className="pt-8 space-y-4">
        <div className="flex items-center space-x-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`h-5 w-5 ${
                i < testimonial.rating
                  ? 'text-yellow-400 fill-current'
                  : 'text-gray-300'
              }`}
            />
          ))}
        </div>

        <p className="text-gray-700 leading-relaxed italic">
          "{testimonial.text}"
        </p>

        <div className="flex items-center space-x-3 pt-4 border-t border-gray-100">
          <Image
            src={testimonial.image}
            alt={testimonial.name}
            width={50}
            height={50}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
            <p className="text-sm text-gray-600">Parent of {testimonial.childName}</p>
            <p className="text-xs text-gray-500">{testimonial.location}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;

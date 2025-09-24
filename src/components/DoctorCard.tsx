import Image from 'next/image';
import Link from 'next/link';
import { Calendar, Star, Award, Users } from 'lucide-react';

interface DoctorCardProps {
  doctor: {
    id: string;
    name: string;
    specialization: string;
    qualification: string;
    experience: string;
    image: string;
    rating: number;
    patients: number;
    description: string;
  };
}

const DoctorCard = ({ doctor }: DoctorCardProps) => {
  return (
    <div className="card group hover:scale-105 transition-transform duration-300">
      <div className="relative mb-4">
        <Image
          src={doctor.image}
          alt={`Dr. ${doctor.name}`}
          width={300}
          height={300}
          className="w-full h-64 object-cover rounded-lg"
        />
        <div className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg">
          <Star className="h-5 w-5 text-yellow-400 fill-current" />
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
            Dr. {doctor.name}
          </h3>
          <p className="text-primary-600 font-medium">{doctor.specialization}</p>
          <p className="text-sm text-gray-600">{doctor.qualification}</p>
        </div>

        <div className="flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center">
            <Award className="h-4 w-4 mr-1" />
            <span>{doctor.experience}</span>
          </div>
          <div className="flex items-center">
            <Users className="h-4 w-4 mr-1" />
            <span>{doctor.patients}+ patients</span>
          </div>
        </div>

        <div className="flex items-center space-x-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`h-4 w-4 ${
                i < Math.floor(doctor.rating)
                  ? 'text-yellow-400 fill-current'
                  : 'text-gray-300'
              }`}
            />
          ))}
          <span className="text-sm text-gray-600 ml-2">({doctor.rating})</span>
        </div>

        <p className="text-sm text-gray-600 line-clamp-2">{doctor.description}</p>

        <Link
          href={`/appointment?doctor=${doctor.id}`}
          className="btn-primary w-full text-center block"
        >
          <Calendar className="h-4 w-4 mr-2 inline" />
          Book Appointment
        </Link>
      </div>
    </div>
  );
};

export default DoctorCard;

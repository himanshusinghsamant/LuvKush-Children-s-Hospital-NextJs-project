import { LucideIcon } from 'lucide-react';

interface ServiceCardProps {
  service: {
    id: string;
    title: string;
    description: string;
    icon: LucideIcon;
    features: string[];
    color: string;
  };
}

const ServiceCard = ({ service }: ServiceCardProps) => {
  const IconComponent = service.icon;

  return (
    <div className="card group hover:scale-105 transition-transform duration-300">
      <div className="flex items-start space-x-4">
        <div className={`p-3 rounded-xl ${service.color} group-hover:scale-110 transition-transform duration-300`}>
          <IconComponent className="h-8 w-8 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors mb-2">
            {service.title}
          </h3>
          <p className="text-gray-600 mb-4">{service.description}</p>
          
          <ul className="space-y-2">
            {service.features.map((feature, index) => (
              <li key={index} className="flex items-center text-sm text-gray-600">
                <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;

import { Wifi, Car, Wind, Clock, Coffee, Users, Sparkles, Zap } from 'lucide-react';
import { amenities } from '../data/hotelData';

const iconMap = {
  Wifi, Car, Wind, Clock, Coffee, Users, Sparkles, Zap
};

const Amenities = () => {
  return (
    <section id="amenities" className="section-padding bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block bg-gold/10 text-gold px-4 py-2 rounded-full text-sm font-semibold mb-4">
            FACILITIES
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-dark-brown mb-4">
            Hotel Amenities
          </h2>
          <div className="h-1 w-24 bg-gold mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Enjoy a range of modern facilities designed for your comfort and convenience
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {amenities.map((amenity, index) => {
            const Icon = iconMap[amenity.icon];
            return (
              <div
                key={index}
                className="card p-8 text-center hover:scale-105 transition-all duration-300 group cursor-pointer border-2 border-transparent hover:border-gold/20"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="bg-gradient-to-br from-gold/20 to-gold/5 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 group-hover:rotate-6">
                  <Icon size={36} className="text-gold" />
                </div>
                <h3 className="text-base font-semibold text-dark-brown group-hover:text-gold transition-colors">
                  {amenity.name}
                </h3>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-r from-dark-brown to-dark-brown/90 rounded-3xl p-8 md:p-12 text-white text-center shadow-2xl">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Experience Luxury at Affordable Prices
          </h3>
          <p className="text-lg text-gray-300 mb-6 max-w-2xl mx-auto">
            Book directly with us and save on commission fees. Get the best rates guaranteed!
          </p>
          <a href="#booking" className="btn-primary inline-block">
            Check Availability
          </a>
        </div>
      </div>
    </section>
  );
};

export default Amenities;

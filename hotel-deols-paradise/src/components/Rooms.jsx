import { Wifi, Wind, Tv, Car, Coffee, ArrowRight, Users } from 'lucide-react';
import { rooms } from '../data/hotelData';

const iconMap = {
  WiFi: Wifi,
  AC: Wind,
  TV: Tv,
  Parking: Car,
  'Room Service': Coffee
};

const Rooms = () => {
  return (
    <section id="rooms" className="section-padding bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-dark-brown/5 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block bg-gold/10 text-gold px-4 py-2 rounded-full text-sm font-semibold mb-4">
            ACCOMMODATIONS
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-dark-brown mb-4">
            Our Rooms
          </h2>
          <div className="h-1 w-24 bg-gold mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose from our comfortable and well-appointed rooms designed for your perfect stay
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room, index) => (
            <div key={room.id} className="card group hover:-translate-y-2" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="relative overflow-hidden h-72">
                <img
                  src={room.image}
                  alt={room.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-brown/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4 bg-gradient-to-r from-gold to-yellow-500 text-dark-brown px-5 py-3 rounded-xl font-bold shadow-xl transform group-hover:scale-110 transition-transform">
                  ₹{room.price}<span className="text-sm font-normal">/night</span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-lg">
                    <div className="flex items-center gap-2 text-dark-brown">
                      <Users size={16} />
                      <span className="text-sm font-medium">Perfect for 2-4 guests</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-bold text-dark-brown mb-4 group-hover:text-gold transition-colors">
                  {room.title}
                </h3>
                
                <div className="flex flex-wrap gap-3 mb-6">
                  {room.amenities.map((amenity, index) => {
                    const Icon = iconMap[amenity];
                    return (
                      <div key={index} className="flex items-center gap-2 text-gray-600 bg-gray-50 px-3 py-2 rounded-lg hover:bg-gold/10 hover:text-gold transition-colors">
                        <Icon size={16} />
                        <span className="text-sm font-medium">{amenity}</span>
                      </div>
                    );
                  })}
                </div>
                
                <a href="#booking" className="btn-primary w-full text-center flex items-center justify-center gap-2 group/btn">
                  Book Now
                  <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Rooms;

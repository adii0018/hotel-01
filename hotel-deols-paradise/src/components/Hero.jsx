import { ArrowRight, Star, Phone } from 'lucide-react';
import { hotelInfo } from '../data/hotelData';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1920&q=80')"
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-dark-brown/95 via-dark-brown/80 to-dark-brown/60"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white py-20">
        <div className="max-w-4xl">
          <div className="flex items-center gap-1 mb-6 animate-pulse">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={24} fill="#d4af37" color="#d4af37" className="drop-shadow-lg" />
            ))}
            <span className="ml-3 text-gold font-semibold text-lg">5 Star Experience</span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight drop-shadow-2xl">
            {hotelInfo.name}
          </h1>
          
          <div className="h-1 w-32 bg-gold mb-6"></div>
          
          <p className="text-2xl sm:text-3xl md:text-4xl text-gold mb-6 font-serif italic">
            {hotelInfo.tagline}
          </p>
          
          <p className="text-lg md:text-xl mb-10 text-gray-100 max-w-2xl leading-relaxed">
            {hotelInfo.description}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <a href="#booking" className="btn-primary inline-flex items-center justify-center gap-2 text-lg px-8 py-4 transform hover:scale-105">
              <Phone size={22} />
              Book Now
              <ArrowRight size={22} />
            </a>
            <a href="#rooms" className="btn-secondary inline-flex items-center justify-center gap-2 text-lg px-8 py-4 border-2 border-white/30 hover:border-gold transform hover:scale-105">
              Explore Rooms
              <ArrowRight size={22} />
            </a>
          </div>

          <div className="flex flex-wrap gap-8 text-sm md:text-base">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-gold rounded-full"></div>
              <span>Prime Location</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-gold rounded-full"></div>
              <span>24/7 Service</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-gold rounded-full"></div>
              <span>Best Rates</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/70 rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

import { Check, Award, Heart, Shield } from 'lucide-react';

const About = () => {
  const highlights = [
    { icon: Award, text: 'Comfortable rooms', color: 'bg-blue-500' },
    { icon: Heart, text: 'Prime location in Indore', color: 'bg-red-500' },
    { icon: Shield, text: 'Friendly service', color: 'bg-green-500' },
    { icon: Check, text: 'Affordable pricing', color: 'bg-gold' }
  ];

  return (
    <section className="section-padding bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-gold/20 rounded-full blur-3xl"></div>
              <img
                src="https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80"
                alt="Hotel Exterior"
                className="rounded-3xl shadow-2xl w-full h-[500px] object-cover relative z-10 transform hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-dark-brown/20 rounded-full blur-3xl"></div>
              
              <div className="absolute bottom-8 left-8 bg-white/95 backdrop-blur-sm p-6 rounded-2xl shadow-xl z-20">
                <div className="text-4xl font-bold text-dark-brown mb-1">500+</div>
                <div className="text-gray-600 font-medium">Happy Guests</div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="inline-block bg-gold/10 text-gold px-4 py-2 rounded-full text-sm font-semibold mb-4">
              ABOUT US
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-dark-brown mb-6 leading-tight">
              Welcome to Hotel Deol's Paradise
            </h2>
            
            <div className="h-1 w-24 bg-gold mb-6"></div>
            
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Located in the heart of Indore, Hotel Deol's Paradise offers a perfect blend of comfort, 
              convenience, and affordability. Whether you're traveling for business or leisure, our hotel 
              provides a warm and welcoming atmosphere that makes you feel right at home.
            </p>
            
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              With modern amenities, spacious rooms, and exceptional service, we ensure your stay is 
              memorable and comfortable. Book directly with us and enjoy the best rates without any 
              commission fees.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {highlights.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="flex items-start gap-4 group">
                    <div className={`${item.color} p-3 rounded-xl text-white group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <Icon size={24} />
                    </div>
                    <div>
                      <span className="text-gray-800 font-semibold text-lg">{item.text}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

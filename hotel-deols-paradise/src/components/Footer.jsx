import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { hotelInfo } from '../data/hotelData';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Rooms', href: '#rooms' },
    { name: 'Amenities', href: '#amenities' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <footer className="bg-dark-brown text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">
              Hotel Deol's <span className="text-gold">Paradise</span>
            </h3>
            <p className="text-gray-300 mb-4 leading-relaxed">
              {hotelInfo.description}
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-gold/10 p-2 rounded-full hover:bg-gold hover:text-dark-brown transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="bg-gold/10 p-2 rounded-full hover:bg-gold hover:text-dark-brown transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="bg-gold/10 p-2 rounded-full hover:bg-gold hover:text-dark-brown transition-all">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-semibold mb-4 text-gold">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-gray-300 hover:text-gold transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-semibold mb-4 text-gold">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-gray-300">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span className="text-sm">{hotelInfo.address}</span>
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <Phone size={18} />
                <span className="text-sm">{hotelInfo.phone}</span>
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <Mail size={18} />
                <span className="text-sm">{hotelInfo.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {currentYear} Hotel Deol's Paradise. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

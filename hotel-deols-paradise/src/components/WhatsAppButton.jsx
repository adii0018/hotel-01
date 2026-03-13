import { MessageCircle } from 'lucide-react';
import { hotelInfo } from '../data/hotelData';

const WhatsAppButton = () => {
  const handleClick = () => {
    window.open(`https://wa.me/${hotelInfo.whatsapp}?text=Hi, I would like to book a room at Hotel Deol's Paradise`, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-all duration-300 hover:scale-110 z-40 animate-bounce"
      aria-label="Contact on WhatsApp"
    >
      <MessageCircle size={28} />
    </button>
  );
};

export default WhatsAppButton;

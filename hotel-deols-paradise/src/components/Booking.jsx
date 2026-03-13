import { useState } from 'react';
import { Calendar, Users, Home, CheckCircle } from 'lucide-react';

const Booking = () => {
  const [formData, setFormData] = useState({
    checkIn: '',
    checkOut: '',
    guests: '1',
    roomType: 'standard'
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="booking" className="section-padding bg-gradient-to-br from-dark-brown to-dark-brown/90 text-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Book Your Stay
          </h2>
          <p className="text-lg text-gray-300">
            Reserve your room directly and get the best rates
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-dark-brown font-semibold mb-2">
                  <Calendar className="inline mr-2" size={20} />
                  Check-in Date
                </label>
                <input
                  type="date"
                  name="checkIn"
                  value={formData.checkIn}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent text-dark-brown"
                />
              </div>

              <div>
                <label className="block text-dark-brown font-semibold mb-2">
                  <Calendar className="inline mr-2" size={20} />
                  Check-out Date
                </label>
                <input
                  type="date"
                  name="checkOut"
                  value={formData.checkOut}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent text-dark-brown"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-dark-brown font-semibold mb-2">
                  <Users className="inline mr-2" size={20} />
                  Number of Guests
                </label>
                <input
                  type="number"
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  min="1"
                  max="10"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent text-dark-brown"
                />
              </div>

              <div>
                <label className="block text-dark-brown font-semibold mb-2">
                  <Home className="inline mr-2" size={20} />
                  Room Type
                </label>
                <select
                  name="roomType"
                  value={formData.roomType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent text-dark-brown"
                >
                  <option value="standard">Standard Room - ₹1500/night</option>
                  <option value="deluxe">Deluxe Room - ₹2200/night</option>
                  <option value="family">Family Room - ₹3000/night</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn-primary w-full text-lg py-4">
              Book Now
            </button>
          </form>

          {showSuccess && (
            <div className="mt-6 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg flex items-center gap-2">
              <CheckCircle size={24} />
              <span className="font-semibold">Booking request received! We'll contact you shortly.</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Booking;

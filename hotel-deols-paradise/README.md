# Hotel Deol's Paradise - Official Website

A modern, responsive hotel booking website built with React, Vite, and Tailwind CSS.

## Features

- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **Modern UI**: Clean, premium design with smooth animations
- **Direct Booking**: Helps hotel get direct bookings without OYO/MakeMyTrip
- **WhatsApp Integration**: Floating WhatsApp button for instant contact
- **Interactive Gallery**: Lightbox image viewer
- **Booking Form**: Easy-to-use booking interface
- **Google Maps**: Embedded location map

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Lucide React Icons

## Color Theme

- Dark Brown: `#2c1a12`
- Gold: `#d4af37`
- White: `#ffffff`

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Project Structure

```
src/
├── components/       # React components
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Rooms.jsx
│   ├── Amenities.jsx
│   ├── Gallery.jsx
│   ├── Booking.jsx
│   ├── Map.jsx
│   ├── Contact.jsx
│   ├── WhatsAppButton.jsx
│   └── Footer.jsx
├── data/            # Hotel data
│   └── hotelData.js
├── App.jsx          # Main app component
└── index.css        # Global styles
```

## Sections

1. **Navbar**: Responsive navigation with mobile menu
2. **Hero**: Full-screen hero section with CTA buttons
3. **About**: Hotel introduction and highlights
4. **Rooms**: Three room types with pricing
5. **Amenities**: Hotel facilities showcase
6. **Gallery**: Photo gallery with lightbox
7. **Booking**: Direct booking form
8. **Map**: Google Maps integration
9. **Contact**: Contact information and form
10. **Footer**: Links and social media

## Customization

Update hotel information in `src/data/hotelData.js`:
- Hotel details
- Room types and pricing
- Amenities
- Gallery images
- Contact information

## License

© 2026 Hotel Deol's Paradise. All rights reserved.

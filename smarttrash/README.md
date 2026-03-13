# SmartTrash - Waste Collection PWA for Accra

A Progressive Web Application connecting waste collectors and residents in Accra, Ghana for fair and reliable waste collection services.

## Project Overview

SmartTrash is designed to help:
- **Residents**: Request waste pickup easily with photo verification and fair pricing
- **Collectors**: Find jobs nearby, save fuel, and build trust through transparent service

## Features

### Phase 1 - Foundation ✅
- Phone-based authentication setup
- Simple signup flows for residents and collectors
- Basic routing and navigation
- Mobile-first, high-contrast UI design

### Phase 2 - Resident Flow (Next)
- Request pickup with photo
- Time selection (Now/Today/Tomorrow)
- View collector status and location
- Job history

### Phase 3 - Collector Flow (Next)
- View available jobs nearby
- Accept jobs
- Photo verification (before/after)
- Mark jobs complete

### Phase 4 - Trust & Verification
- Photo-based job verification
- Shared job details view
- Issue reporting

### Phase 5 - PWA Features
- Offline support with IndexedDB
- Service worker for caching
- Installable on home screen

### Phase 6 - Admin Dashboard
- Job statistics
- Price analytics
- Issue management

## Tech Stack

- **Frontend**: React 19 + Vite
- **Routing**: React Router DOM
- **Backend**: Firebase (Auth, Firestore, Storage)
- **Offline**: LocalForage
- **Maps**: Leaflet + OpenStreetMap
- **PWA**: Service Worker + Manifest

## Getting Started

### Prerequisites
- Node.js 18+ installed
- Firebase project created

### Installation

1. Install dependencies:
```bash
npm install
```

2. Configure Firebase:
   - Go to Firebase Console (https://console.firebase.google.com)
   - Create a new project or use existing
   - Enable Authentication > Phone provider
   - Enable Firestore Database
   - Enable Storage
   - Copy your config from Project Settings > Your apps > Web app
   - Update `src/config/firebase.js` with your credentials

3. Run development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## Project Structure

```
smarttrash/
├── public/
│   ├── manifest.json          # PWA manifest
│   └── icons/                 # App icons (to be added)
├── src/
│   ├── config/
│   │   └── firebase.js        # Firebase configuration
│   ├── contexts/
│   │   └── AuthContext.jsx    # Authentication state management
│   ├── pages/
│   │   ├── Welcome.jsx        # Landing page
│   │   ├── SignupResident.jsx # Resident signup
│   │   ├── SignupCollector.jsx# Collector signup
│   │   ├── ResidentDashboard.jsx
│   │   └── CollectorDashboard.jsx
│   ├── utils/
│   │   ├── priceEstimator.js  # Price calculation logic
│   │   └── offlineStorage.js  # Offline data management
│   ├── App.jsx                # Main app with routing
│   ├── main.jsx               # Entry point
│   └── index.css              # Global styles
└── package.json
```

## Design Principles

1. **Mobile-First**: Designed for basic Android phones, works on any device
2. **High Contrast**: Readable in bright sunlight
3. **Big Touch Targets**: Easy to tap with gloves or dusty hands
4. **Simple Language**: Clear instructions, minimal text
5. **Offline-Ready**: Works when signal is poor
6. **Trust-Building**: Photo verification protects both parties

## Price Ranges (Ghana Cedis)

- Small (1-2 bags): GHS 15-25
- Medium (3-5 bags): GHS 25-40
- Large (6+ bags): GHS 40-60

These are suggested ranges based on typical Accra prices. Users can negotiate final price.

## Next Steps

1. Complete Firebase authentication implementation
2. Build request pickup flow with camera integration
3. Implement real-time job matching
4. Add map integration for navigation
5. Implement photo verification system
6. Add offline sync capabilities
7. Create service worker for PWA features

## Contributing

This is a final year project. Feedback and suggestions welcome!

## License

MIT License - Built for the people of Accra

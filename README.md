# ChaiSpot ☕

India's #1 chai stall rating and discovery platform.

## Features
- Browse and search chai stalls by city and type
- Rate stores with 1-5 stars
- Write detailed reviews
- Add new chai stores
- User authentication with Firebase
- Real-time data with Firestore
- Fully responsive mobile design

## Tech Stack
- React 18
- Vite
- Tailwind CSS
- Firebase (Auth + Firestore + Storage)
- Lucide React Icons

## Quick Start

### Prerequisites
- Node.js 16+
- Git

### Installation
```bash
git clone [your-repo-url]
cd chaispot
npm install
```

### Development
```bash
npm run dev
```
Open http://localhost:3000

### Build
```bash
npm run build
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Then drag 'dist' folder to Netlify
```

## Firebase Setup
1. Create project at console.firebase.google.com
2. Enable Authentication (Email + Google)
3. Create Firestore Database
4. Copy credentials to .env.local
5. Update firebaseConfig.js

## License
MIT

---
Made with ❤️ for chai lovers everywhere ☕

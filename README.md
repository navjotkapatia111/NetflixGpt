# NetflixGPT 🎬

A modern, AI-powered Netflix clone built with React, TypeScript, and OpenAI integration. Browse movies, get personalized recommendations using GPT, and enjoy a seamless streaming experience.

## ✨ Features

### 🎥 Movie Browsing
- **Now Playing Movies** - Discover currently trending movies
- **Popular Movies** - Browse the most popular titles
- **Top Rated** - Explore critically acclaimed films
- **Upcoming Releases** - Stay ahead with upcoming movies
- **Movie Trailers** - Watch trailers directly in the background

### 🤖 AI-Powered Search
- **GPT Integration** - Get intelligent movie recommendations using OpenAI
- **Natural Language Search** - Search movies using conversational queries
- **Personalized Suggestions** - AI-powered movie suggestions based on your preferences

### 🔐 Authentication
- **Firebase Authentication** - Secure sign-in and sign-up
- **User Profiles** - Customizable user profiles with avatars
- **Session Management** - Persistent login sessions

### 🌍 Multi-Language Support
- **English** - Full English language support
- **Hindi** - Complete Hindi language interface
- **Easy Language Switching** - Toggle between languages seamlessly

### 🎨 Modern UI/UX
- **Responsive Design** - Optimized for all screen sizes
- **Tailwind CSS** - Beautiful, modern styling
- **Smooth Animations** - Enhanced user experience
- **Netflix-like Interface** - Familiar and intuitive design

## 🛠️ Tech Stack

### Frontend
- **React 19** - Modern React with latest features
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool
- **Tailwind CSS 4** - Utility-first CSS framework
- **React Router 7** - Client-side routing

### State Management
- **Redux Toolkit** - Efficient state management
- **React Redux** - React bindings for Redux

### Backend & APIs
- **Firebase** - Authentication and analytics
- **OpenAI API** - GPT-powered movie recommendations
- **TMDB API** - The Movie Database for movie data

### Development Tools
- **ESLint** - Code linting and quality
- **TypeScript ESLint** - TypeScript-specific linting rules

## 📁 Project Structure

```
NetflixGPT/
├── src/
│   ├── components/          # React components
│   │   ├── body.tsx         # Main router component
│   │   ├── browse.tsx       # Browse page component
│   │   ├── header.tsx       # Navigation header
│   │   ├── login.tsx        # Authentication page
│   │   ├── maincontainer.tsx    # Hero section with featured movie
│   │   ├── secondarycontainer.tsx  # Movie lists container
│   │   ├── movielist.tsx    # Movie list component
│   │   ├── moviecard.tsx    # Individual movie card
│   │   ├── suggestions.tsx  # GPT movie suggestions
│   │   ├── videobackground.tsx  # Background video player
│   │   └── videotitle.tsx   # Video title overlay
│   ├── hooks/               # Custom React hooks
│   │   ├── usenow.tsx       # Fetch now playing movies
│   │   ├── usepopular.tsx   # Fetch popular movies
│   │   ├── usetoprate.tsx   # Fetch top rated movies
│   │   ├── useupcoming.tsx  # Fetch upcoming movies
│   │   └── usetrailer.tsx   # Fetch movie trailers
│   ├── utils/               # Utility functions and configs
│   │   ├── appstore.tsx     # Redux store configuration
│   │   ├── slice.tsx        # User slice
│   │   ├── movieslice.tsx   # Movies slice
│   │   ├── gptSlice.tsx     # GPT search slice
│   │   ├── configSlice.tsx  # App config slice
│   │   ├── firebase.tsx     # Firebase configuration
│   │   ├── openai.tsx       # OpenAI client setup
│   │   ├── constants.tsx    # App constants
│   │   ├── languageconstants.tsx  # Language translations
│   │   └── validate.tsx     # Form validation
│   ├── assets/              # Static assets
│   ├── App.tsx              # Root component
│   ├── main.tsx             # Application entry point
│   └── index.css            # Global styles
├── public/                  # Public assets
├── package.json             # Dependencies and scripts
├── vite.config.ts           # Vite configuration
├── tsconfig.json            # TypeScript configuration
└── firebase.json            # Firebase configuration
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Firebase Account** - For authentication
- **OpenAI API Key** - For GPT features
- **TMDB API Key** - For movie data

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd NetflixGPT
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Firebase**
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Authentication (Email/Password)
   - Copy your Firebase config to `src/utils/firebase.tsx`

4. **Configure OpenAI**
   - Get your API key from [OpenAI](https://platform.openai.com/)
   - Add your API key to `src/utils/constants.tsx` (consider using environment variables)

5. **Configure TMDB API**
   - Get your API key from [TMDB](https://www.themoviedb.org/settings/api)
   - Update the `API_OPTIONS` in `src/utils/constants.tsx`

6. **Start the development server**
   ```bash
   npm run dev
   ```

7. **Open your browser**
   - Navigate to `http://localhost:5173`

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔧 Configuration

### Environment Variables (Recommended)

Create a `.env` file in the root directory:

```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
VITE_OPENAI_API_KEY=your_openai_api_key
VITE_TMDB_API_KEY=your_tmdb_api_key
```

### Firebase Setup

1. Create a new Firebase project
2. Enable Email/Password authentication
3. Copy configuration to `src/utils/firebase.tsx`

### TMDB API Setup

1. Sign up at [TMDB](https://www.themoviedb.org/)
2. Generate an API key from settings
3. Update `API_OPTIONS` in `src/utils/constants.tsx`

## 🎯 Key Features Explained

### Redux State Management

The app uses Redux Toolkit for state management with four main slices:

- **User Slice** - Manages authentication state and user data
- **Movies Slice** - Stores movie data (now playing, popular, top rated, upcoming)
- **GPT Slice** - Handles GPT search state and results
- **Config Slice** - Manages app configuration (language, etc.)

### Custom Hooks

Custom hooks fetch movie data from TMDB API:

- `useNow()` - Fetches currently playing movies
- `usePopular()` - Fetches popular movies
- `useTopRate()` - Fetches top-rated movies
- `useUpcoming()` - Fetches upcoming movies
- `useTrailer()` - Fetches movie trailer videos

### GPT Integration

The app integrates OpenAI GPT to provide intelligent movie recommendations. Users can search for movies using natural language, and GPT will suggest relevant titles.

## 🎨 UI Components

- **Header** - Navigation with user profile and search toggle
- **Login** - Authentication form with sign-in/sign-up
- **MainContainer** - Hero section with featured movie and trailer
- **SecondaryContainer** - Movie lists (Now Playing, Popular, etc.)
- **MovieList** - Horizontal scrolling movie list
- **MovieCard** - Individual movie poster card
- **Suggestions** - GPT-powered movie suggestions

## 🔒 Security Notes

⚠️ **Important**: The current implementation has API keys in the source code. For production:

1. Move all API keys to environment variables
2. Use a backend proxy for sensitive API calls
3. Implement proper CORS policies
4. Add rate limiting for API calls
5. Never commit API keys to version control

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

The `dist` folder will contain the production-ready files.

### Deploy to Firebase Hosting

```bash
firebase deploy
```

### Deploy to Vercel/Netlify

1. Connect your repository
2. Set environment variables
3. Deploy automatically on push

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [The Movie Database (TMDB)](https://www.themoviedb.org/) - For movie data
- [OpenAI](https://openai.com/) - For GPT API
- [Firebase](https://firebase.google.com/) - For authentication
- [Netflix](https://www.netflix.com/) - UI/UX inspiration

## 📧 Contact

For questions or support, please open an issue on GitHub.

---

Made with ❤️ using React, TypeScript, and AI

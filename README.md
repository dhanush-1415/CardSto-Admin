# CardSto Admin

A modern and responsive admin panel for managing customers. Built with React, Vite, and Tailwind CSS.

## Features

- 🎨 Modern UI with blue/purple theme
- 👥 Customer management interface
- 🔍 Search and filter customers
- 📱 Fully responsive design
- 🌙 Dark mode support
- 🚫 No API dependencies - uses mock data

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Login

The application uses mock authentication. You can log in with any email and password.

## Project Structure

```
CardSto-Admin/
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── layout/      # Layout components (Navbar, Sidebar)
│   │   └── ui/          # shadcn/ui components
│   ├── pages/           # Page components
│   │   ├── Customers.jsx
│   │   ├── Login.jsx
│   │   └── NotFound.jsx
│   ├── contexts/        # React contexts
│   ├── store/          # Zustand stores
│   └── lib/            # Utility functions
├── public/             # Static assets
└── package.json        # Dependencies
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Theme

The application uses a custom blue/purple color scheme defined in `src/index.css`. The primary color is a vibrant purple (`262 83% 58%`).

## Technologies Used

- React 18
- Vite
- Tailwind CSS
- shadcn/ui
- React Router
- Zustand (state management)
- Lucide React (icons)
- Sonner (toast notifications)

## License

Private project - All rights reserved.

# RentScape - Home Finder Lite

A modern, lightweight property rental application built with React and TypeScript.

## About the App

RentScape helps users discover and favorite rental properties with an intuitive, responsive interface. The app features 32 diverse properties across multiple locations with real-time search, filtering by location and price, and persistent favorites using localStorage.

**Key Design Decisions:**
- **Minimalist Architecture**: Removed 40+ unused UI components to maintain a lean codebase (~5KB vs typical bloated setups)
- **Performance First**: useMemo and useCallback hooks prevent unnecessary re-renders during filtering and search
- **User Experience**: Persistent favorites via localStorage, smooth animations with staggered delays, and accessible UI patterns
- **Type Safety**: Full TypeScript implementation ensures reliability
- **Modern Stack**: Vite for fast builds, Tailwind CSS for utility-first styling, shadcn-ui for accessible components

## Technologies

- React 18 with TypeScript
- Vite for blazing-fast development
- Tailwind CSS & shadcn-ui components
- React Router for navigation
- TanStack Query for state management

## Getting Started

```sh
npm install
npm run dev
```

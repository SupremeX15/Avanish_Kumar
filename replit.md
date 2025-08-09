# Portfolio Website for Avanish Kumar

## Overview

This is a modern, minimalist portfolio website built with React and TypeScript for Avanish Kumar, featuring a professional black, grey, and gradient color scheme. The application serves as a personal portfolio showcase highlighting his work as a Software Engineer at Microsoft, AI Agent developer, and Content Creator helping 500K+ audience. The website includes a full-stack architecture with a Node.js/Express backend for handling contact form submissions and data persistence.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes

- Updated hero section with typing animation for "Game Developer", "Web Developer", "AI & Tech"
- Updated personal information to reflect Microsoft experience and AI Agent work
- Added coding profiles section with links to GitHub, CodeChef, GeeksforGeeks, LeetCode, StopStalk
- Updated contact information with correct email addresses
- Updated social media links with correct LinkedIn and GitHub profiles
- Modified skills sections to include AI Agents, GitHub Copilot, Android development technologies
- Updated experience section with Microsoft Software Engineer roles and achievements
- Updated statistics to show 12000+ students mentored and 500K+ audience reached
- Added emojis to experience section tabs and enhanced hero section animations
- Created company logo marquee above about section
- Updated profile picture to use personal photo in circular format
- Updated About Me section to focus on game and web development
- Set name display to single line with responsive design
- Removed Awards section from portfolio

## System Architecture

### Frontend Architecture
The client-side is built using **React 18** with **TypeScript** and follows a component-based architecture:

- **UI Framework**: Uses shadcn/ui components built on Radix UI primitives for consistent, accessible design
- **Styling**: Tailwind CSS with custom CSS variables for theming, including portfolio-specific color schemes
- **State Management**: TanStack Query (React Query) for server state and caching
- **Routing**: Wouter for lightweight client-side routing
- **Animations**: Framer Motion for smooth transitions and scroll-based animations
- **Theme System**: Custom dark/light mode toggle with persistent storage
- **Build Tool**: Vite for fast development and optimized builds

### Backend Architecture
The server-side uses **Express.js** with **TypeScript** in ESM format:

- **API Layer**: RESTful endpoints for contact form submissions and message retrieval
- **Validation**: Zod schemas for type-safe data validation
- **Storage Interface**: Abstracted storage layer with in-memory implementation (ready for database integration)
- **Development**: Hot module replacement and error overlays for development experience

### Data Storage Solutions
Currently implements an **in-memory storage system** with plans for PostgreSQL integration:

- **Schema Definition**: Drizzle ORM with PostgreSQL dialect for type-safe database operations
- **Tables**: Users and contact messages with proper relationships
- **Migration Support**: Drizzle Kit for database schema management
- **Connection**: Configured for Neon Database (serverless PostgreSQL)

### Authentication and Authorization
Basic user system structure is in place but not actively used:

- **User Schema**: Defined with username/password fields
- **Storage Interface**: Methods for user creation and retrieval
- **Future Enhancement**: Ready for authentication middleware integration

### Component Architecture
The frontend follows a modular component structure:

- **Page Components**: Single home page with multiple sections
- **Section Components**: Hero, About, Projects, Experience, Awards, Contact
- **UI Components**: Reusable shadcn/ui component library
- **Custom Hooks**: Intersection observer, mobile detection, scroll progress, toast notifications
- **Theme Provider**: Context-based theme management

### Performance Optimizations
- **Lazy Loading**: Images with proper loading strategies
- **Bundle Splitting**: Vite's automatic code splitting
- **Smooth Scrolling**: Intersection Observer API for scroll animations
- **Responsive Design**: Mobile-first approach with proper breakpoints
- **Optimized Assets**: WebP image support and font optimization

## External Dependencies

### Core Framework Dependencies
- **@vitejs/plugin-react**: React support for Vite build system
- **express**: Node.js web framework for API server
- **drizzle-orm**: Type-safe ORM for database operations
- **@tanstack/react-query**: Server state management and caching
- **framer-motion**: Animation library for smooth transitions

### UI and Styling
- **@radix-ui/react-***: Accessible UI primitives (accordion, dialog, dropdown, etc.)
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **clsx & tailwind-merge**: Conditional class name utilities

### Database and Validation
- **@neondatabase/serverless**: Serverless PostgreSQL database driver
- **drizzle-zod**: Zod integration for schema validation
- **zod**: TypeScript-first schema validation library

### Development Tools
- **tsx**: TypeScript execution environment for development
- **esbuild**: Fast JavaScript bundler for production builds
- **@replit/vite-plugin-***: Replit-specific development enhancements
- **typescript**: Static type checking and compilation

### Utility Libraries
- **date-fns**: Modern date utility library
- **lucide-react**: Icon library with React components
- **cmdk**: Command palette component
- **embla-carousel-react**: Carousel/slider component

### Form Handling
- **react-hook-form**: Efficient form management
- **@hookform/resolvers**: Form validation resolvers

The application is configured for deployment on Replit with proper environment variable handling and production build optimization.
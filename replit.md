# FoodHub - Food Delivery Application

## Overview

FoodHub is a modern food delivery web application that allows users to browse menus, add items to their cart, and place orders for delivery. The application features a clean, responsive design with a React frontend, Express.js backend, and PostgreSQL database. It includes comprehensive cart management, order processing, and a seamless checkout experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React 18** with TypeScript for type safety and modern development patterns
- **Vite** as the build tool for fast development and optimized production builds
- **Wouter** for lightweight client-side routing instead of React Router
- **TanStack Query** for server state management, caching, and data fetching
- **Tailwind CSS** with **shadcn/ui** components for consistent, accessible UI design
- **Custom hooks** for cart management (`useCart`) and mobile detection (`useIsMobile`)

### Backend Architecture
- **Express.js** server with TypeScript for API endpoints and middleware
- **RESTful API design** with clear separation between menu and order operations
- **In-memory storage** with `MemStorage` class implementing `IStorage` interface for development
- **Validation** using Zod schemas for type-safe data handling
- **Error handling** middleware for consistent error responses

### Component Structure
- **Modular component design** with clear separation of concerns
- **UI components** in `/components/ui/` following shadcn/ui patterns
- **Feature components** for major functionality (cart, checkout, menu, etc.)
- **Custom hooks** for reusable stateful logic
- **Responsive design** with mobile-first approach

### Data Management
- **Drizzle ORM** configured for PostgreSQL with type-safe database operations
- **Schema definitions** in shared directory for consistent types across frontend and backend
- **Zod validation schemas** generated from Drizzle schemas for runtime validation
- **Type safety** throughout the stack with shared TypeScript types

### State Management
- **React Query** for server state with caching and background updates
- **Local component state** for UI-specific state management
- **Custom cart hook** for shopping cart operations and persistence
- **Toast notifications** for user feedback on actions

### Development Experience
- **Replit integration** with development banners and error overlays
- **Hot module replacement** in development with Vite
- **TypeScript** strict mode for enhanced type checking
- **Path aliases** for clean imports (`@/`, `@shared/`)

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless** - PostgreSQL serverless database driver
- **drizzle-orm** and **drizzle-kit** - Type-safe ORM and migration tools
- **express** - Node.js web framework for API server
- **react** and **react-dom** - Frontend framework and rendering

### UI and Styling
- **@radix-ui/** components - Accessible, unstyled UI primitives
- **tailwindcss** - Utility-first CSS framework
- **class-variance-authority** - Utility for managing component variants
- **lucide-react** - Icon library for consistent iconography

### Development and Build Tools
- **vite** - Fast build tool and development server
- **typescript** - Static type checking
- **tsx** - TypeScript execution environment
- **esbuild** - Fast JavaScript bundler for production

### Validation and Forms
- **zod** - Runtime type validation
- **react-hook-form** with **@hookform/resolvers** - Form management
- **drizzle-zod** - Zod schema generation from Drizzle schemas

### Database and Session Management
- **connect-pg-simple** - PostgreSQL session store for Express sessions
- **pg** - PostgreSQL client library

### Additional Libraries
- **date-fns** - Date utility library
- **nanoid** - Unique ID generation
- **cmdk** - Command palette component
- **embla-carousel-react** - Carousel/slider component
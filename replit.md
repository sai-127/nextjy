# The Next Level Nutrition - E-commerce Platform

## Overview

The Next Level Nutrition is a modern e-commerce platform built for supplement retail in Ahmedabad. The application features a dark-themed design with vibrant orange accents, targeting the local fitness community with same-day delivery and authentic supplement verification. It's built as a full-stack TypeScript application with a React frontend and Express backend, emphasizing performance, user experience, and local market focus.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with shadcn/ui components for consistent, modern UI
- **State Management**: TanStack Query for server state management and caching
- **Authentication**: Session-based authentication integrated with Replit's OIDC provider

### Backend Architecture
- **Runtime**: Node.js with Express.js server framework
- **Language**: TypeScript with ES modules for modern development
- **API Design**: RESTful API endpoints with proper error handling and request logging
- **Authentication**: Passport.js with OpenID Connect strategy for Replit authentication
- **Session Management**: Express sessions with PostgreSQL storage using connect-pg-simple

### Data Layer
- **Database**: PostgreSQL with Neon serverless hosting
- **ORM**: Drizzle ORM with type-safe queries and migrations
- **Schema**: Comprehensive e-commerce schema including users, products, categories, cart, orders, reviews, and blog posts
- **Connection**: Neon serverless driver with WebSocket support for optimal performance

### Development & Build
- **Development Server**: Vite for fast development with HMR
- **Build Process**: Vite for frontend bundling, esbuild for backend compilation
- **Type Checking**: Strict TypeScript configuration across client, server, and shared modules
- **Path Aliases**: Configured for clean imports (@, @shared, @assets)

### Design System
- **Typography**: Bebas Neue for headings (fitness industry standard) and Open Sans for body text
- **Color Scheme**: Dark mode theme with electric orange primary (#FF8C00) and charcoal background
- **Icons**: Lucide React icons throughout the application
- **Components**: shadcn/ui component library with custom theming

### Key Features
- **Product Management**: Full CRUD operations with categories, filtering, and search
- **Shopping Cart**: Persistent cart with real-time updates and overlay interface
- **Order Processing**: Complete checkout flow with shipping address and payment options
- **User Reviews**: Review system with ratings and user authentication
- **Content Management**: Blog system for nutrition and fitness content
- **Local Focus**: Ahmedabad-specific features like same-day delivery and local gym partnerships

## External Dependencies

### Database & Storage
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle Kit**: Database migrations and schema management

### Authentication & Sessions
- **Replit OIDC**: OpenID Connect authentication provider
- **Passport.js**: Authentication middleware with strategy pattern
- **connect-pg-simple**: PostgreSQL session store for Express

### Frontend Libraries
- **TanStack Query**: Server state management with caching and synchronization
- **Radix UI**: Accessible component primitives for complex UI elements
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **React Hook Form**: Form handling with validation
- **Wouter**: Minimalist routing library

### Development Tools
- **Vite**: Build tool with fast development server and optimized production builds
- **TypeScript**: Static type checking across the entire application
- **ESBuild**: Fast JavaScript bundler for backend compilation
- **PostCSS**: CSS processing with Tailwind and Autoprefixer

### Payment Integration
- **Stripe**: Payment processing infrastructure (React Stripe.js components included)

### Utilities
- **date-fns**: Date manipulation and formatting
- **clsx**: Conditional CSS class composition
- **nanoid**: Unique ID generation
- **memoizee**: Function memoization for performance optimization
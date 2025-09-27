# Food Security Jordan

## Overview

This is a bilingual (Arabic/English) web application focusing on Food Security in Jordan. The project provides comprehensive information about Jordan's agricultural practices, irrigation systems, crops, plants, vertical farming, and plant diseases. Built as a full-stack application with a React frontend and Express backend, it serves as an educational platform highlighting Jordan's agricultural challenges and innovations in one of the world's most water-scarce countries.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript, using Vite as the build tool
- **Routing**: Client-side routing with Wouter library for lightweight navigation
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom color scheme (green #3A7D44 and beige #F5F5DC themes)
- **State Management**: React Context for theme and language management, TanStack Query for server state
- **Internationalization**: Custom translation system supporting English and Arabic with RTL layout support

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Development**: Hot reload with Vite middleware integration
- **API Design**: RESTful API structure with /api prefix routing
- **Error Handling**: Centralized error middleware with structured error responses

### Data Storage Solutions
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Schema Management**: Shared schema definitions with Zod validation
- **Development Storage**: In-memory storage implementation for development/testing
- **Migrations**: Drizzle Kit for database schema migrations

### Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **Security**: No complex authentication system implemented - appears to be designed for public access

### Content Management
- **Static Data**: JSON-based data storage for agricultural information, statistics, and educational content
- **Bilingual Content**: All content structured with English/Arabic language objects
- **Assets**: Static asset management through Vite with custom aliases

### Responsive Design
- **Mobile-First**: Responsive design with mobile breakpoints and touch-friendly interactions
- **Theme System**: Light/dark mode support with CSS custom properties
- **Typography**: Custom font loading (Inter, Architects Daughter, DM Sans, Fira Code, Geist Mono)
- **Animations**: Custom CSS animations for splash screen and page transitions

### Development Workflow
- **Build System**: Vite for frontend bundling, esbuild for backend compilation
- **Type Safety**: Full TypeScript coverage with shared types between frontend and backend
- **Code Organization**: Monorepo structure with shared schemas and utilities

## External Dependencies

### Core Frameworks
- **React**: Frontend UI framework with hooks and context
- **Express.js**: Backend web framework for Node.js
- **Vite**: Frontend build tool and development server

### Database and ORM
- **Neon Database**: Serverless PostgreSQL hosting
- **Drizzle ORM**: Type-safe PostgreSQL ORM
- **Drizzle Kit**: Database migrations and schema management

### UI and Styling
- **Tailwind CSS**: Utility-first CSS framework
- **Radix UI**: Accessible component primitives
- **Shadcn/ui**: Pre-built component library
- **Lucide React**: Icon library

### Development Tools
- **TypeScript**: Static type checking
- **TanStack Query**: Server state management
- **Wouter**: Lightweight client-side routing
- **Chart.js**: Data visualization library

### Build and Development
- **ESBuild**: Fast JavaScript bundler for backend
- **PostCSS**: CSS processing with Autoprefixer
- **Replit Plugins**: Development environment integration (cartographer, dev-banner, runtime-error-modal)

### Validation and Forms
- **Zod**: Schema validation library
- **React Hook Form**: Form state management
- **Hookform Resolvers**: Form validation integration

### Session and Security
- **Connect-pg-simple**: PostgreSQL session store for Express
- **Express Session**: Session middleware

### Utilities
- **Date-fns**: Date manipulation library
- **Clsx**: Conditional className utility
- **Class-variance-authority**: Variant-based styling utility
- **Nanoid**: Unique ID generation
# Ponmuthu S Portfolio Website

## Overview

This is a personal portfolio website for Ponmuthu S, a postgraduate student and full-stack developer. The project showcases his skills, projects, certificates, and contact information in a modern, responsive single-page application. Built as a full-stack application with React frontend and Express backend, it demonstrates proficiency in modern web development technologies and serves as both a portfolio piece and a technical showcase.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, professional design
- **UI Components**: Radix UI primitives for accessible, unstyled components
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for type safety across the entire stack
- **Session Management**: PostgreSQL-based session storage using connect-pg-simple
- **Development**: Hot module replacement and development middleware integration

### Data Storage Solutions
- **Database**: PostgreSQL configured through Neon Database serverless platform
- **ORM**: Drizzle ORM for type-safe database operations and schema management
- **Schema**: Simple user authentication schema with username/password structure
- **Migrations**: Drizzle Kit for database schema migrations and management

### Authentication and Authorization
- **Session-based Authentication**: Uses express-session with PostgreSQL store
- **User Schema**: Basic user model with unique username and hashed password fields
- **Storage Interface**: Abstracted storage layer with in-memory fallback for development

### External Dependencies
- **Database Hosting**: Neon Database for serverless PostgreSQL
- **UI Component Library**: shadcn/ui built on Radix UI primitives
- **Icons**: Lucide React for consistent iconography
- **Fonts**: Google Fonts (Inter) for typography
- **Development Tools**: 
  - Replit integration for cloud development
  - Cartographer plugin for development insights
  - Runtime error overlay for debugging

### Development and Deployment
- **Development Server**: Vite dev server with Express API proxy
- **Production Build**: Vite builds frontend, esbuild bundles backend
- **Static Assets**: Served through Express with Vite middleware in development
- **Environment**: Supports both development and production configurations with appropriate middleware

The architecture follows a monorepo structure with shared TypeScript definitions, enabling type safety across frontend and backend boundaries while maintaining clear separation of concerns.
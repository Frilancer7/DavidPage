# Overview

This is a comprehensive fan website dedicated to Cristiano Ronaldo (CR7) built as a full-stack web application. The project features a football-themed design showcasing Ronaldo's career statistics, trophies, achievements, and career timeline. It's structured as a modern React single-page application with an Express.js backend, utilizing TypeScript throughout for type safety. The site includes authentic data about Ronaldo's career with a professional sports website aesthetic.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite as the build tool
- **Routing**: Wouter for client-side routing with a simple two-page structure (home and 404)
- **Styling**: Tailwind CSS with a custom design system using CSS variables for theming
- **UI Components**: Comprehensive component library built on Radix UI primitives with shadcn/ui styling
- **State Management**: TanStack Query for server state management and data fetching
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM configured for PostgreSQL with schema-first approach
- **Development Setup**: Hot reload with tsx for development, esbuild for production builds
- **Storage Interface**: Abstracted storage layer with both in-memory and database implementations

## Data Storage
- **Database**: PostgreSQL configured through Neon Database serverless connection
- **Schema Management**: Drizzle Kit for migrations and schema synchronization
- **ORM**: Drizzle ORM with Zod integration for runtime type validation
- **Session Storage**: PostgreSQL-based session storage using connect-pg-simple

## Development Environment
- **Build System**: Vite for frontend bundling with React plugin and development server
- **Development Tools**: Replit integration with cartographer plugin and runtime error overlay
- **Type Checking**: Strict TypeScript configuration with path mapping for clean imports
- **Code Quality**: ESLint and Prettier integration through the build pipeline

## External Dependencies

- **Database**: Neon Database (PostgreSQL serverless)
- **UI Framework**: Radix UI component primitives
- **Styling**: Tailwind CSS with PostCSS processing
- **Image Assets**: Unsplash for placeholder imagery
- **Font Loading**: Google Fonts (Inter family)
- **Development Platform**: Replit with specialized plugins for development experience
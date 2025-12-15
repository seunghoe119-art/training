# WADE Basketball Training App

## Overview

WADE is a mobile-first basketball training application designed for Korean-speaking users. The app provides structured basketball training drills organized by categories (ball handling, shooting, dribbling, passing, defense) with a sporty dark theme aesthetic emphasizing basketball's dynamic energy.

The application follows a full-stack TypeScript architecture with React frontend, Express backend, and PostgreSQL database using Drizzle ORM.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Build Tool**: Vite with HMR support

The frontend follows a component-based architecture with:
- Page components in `client/src/pages/`
- Reusable UI components in `client/src/components/`
- shadcn/ui primitives in `client/src/components/ui/`
- Custom hooks in `client/src/hooks/`

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM with PostgreSQL
- **API Pattern**: RESTful endpoints under `/api/` prefix
- **Development**: Vite middleware integration for HMR

The backend uses an in-memory storage implementation (`MemStorage`) that can be swapped for database storage. Routes are registered in `server/routes.ts` with a clean separation between HTTP handling and data access.

### Data Models
Three main entities defined in `shared/schema.ts`:
1. **Users**: Basic authentication with username/password
2. **TrainingCategories**: Basketball skill categories (볼 핸들링, 슈팅, etc.)
3. **TrainingDrills**: Individual drills within categories

### Design System
The app follows specific design guidelines in `design_guidelines.md`:
- Dark theme with red gradient cards (#A6302E)
- Korean language UI
- Mobile-optimized layout with fixed bottom navigation
- Large bold typography for card titles
- Dynamic basketball player imagery

### Path Aliases
- `@/*` → `client/src/*`
- `@shared/*` → `shared/*`
- `@assets/*` → `attached_assets/*`

## External Dependencies

### Database
- **PostgreSQL**: Primary database (configured via `DATABASE_URL` environment variable)
- **Drizzle ORM**: Type-safe database queries and schema management
- **drizzle-kit**: Database migrations via `npm run db:push`

### UI Components
- **shadcn/ui**: Comprehensive component library built on Radix UI primitives
- **Radix UI**: Accessible, unstyled UI primitives
- **Lucide React**: Icon library
- **Tailwind CSS**: Utility-first CSS framework

### State & Data Fetching
- **TanStack React Query**: Server state management and caching
- **Zod**: Schema validation (integrated with Drizzle via drizzle-zod)

### Build & Development
- **Vite**: Frontend bundler with React plugin
- **esbuild**: Server bundling for production
- **tsx**: TypeScript execution for development
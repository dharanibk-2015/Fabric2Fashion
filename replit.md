# Mayil Garments - E-commerce Platform

## Overview

Mayil Garments is a fashion e-commerce web application specializing in Men's and Kids' clothing. The platform features a complete shopping experience including product browsing, cart management, checkout flow, and an admin dashboard for store management. The application uses a peacock-themed color palette and targets the Indian market with INR pricing.

## Recent Changes (December 2025)

### New Features Added:
1. **Dynamic Hero Carousel**: Home page now features an auto-rotating image carousel with 5 slides, navigation arrows, and dot indicators
2. **Enhanced Navigation**: Header dropdown menus show category items when hovering over Men/Kids links
3. **Account Creation at Checkout**: Customers can create an account during checkout with password validation
4. **Product Quick View**: Quick view modal appears on product cards with image zoom functionality
5. **Size Guide**: Product detail pages include comprehensive size guides (different for Men vs Kids products)
6. **Image Zoom**: Products can be zoomed on hover for detailed viewing

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: 
  - React Context API for global state (Auth, Cart)
  - TanStack React Query for server state management
- **Styling**: 
  - Tailwind CSS v4 with custom theme variables
  - shadcn/ui component library (New York style)
  - Custom fonts: Playfair Display (serif headings) + DM Sans (body text)
- **Build Tool**: Vite with custom plugins for Replit integration

### Backend Architecture
- **Runtime**: Node.js with Express
- **API Pattern**: RESTful endpoints prefixed with `/api`
- **Development**: Hot module replacement via Vite middleware
- **Production**: Static file serving with SPA fallback

### Data Storage
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts` (shared between client/server)
- **Current State**: In-memory storage implementation (`MemStorage` class) with interface ready for database migration
- **Migrations**: Drizzle Kit configured for PostgreSQL (`drizzle.config.ts`)

### Project Structure
```
├── client/           # React frontend
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   │   ├── layout/       # Navbar, Footer
│   │   │   ├── ui/           # shadcn/ui components
│   │   │   ├── QuickView.tsx # Product quick view modal with zoom
│   │   │   └── product-card.tsx # Product card with quick view
│   │   ├── pages/        # Route pages
│   │   ├── lib/          # Utilities, context, mock data
│   │   └── hooks/        # Custom React hooks
├── server/           # Express backend
│   ├── index.ts      # Entry point
│   ├── routes.ts     # API route registration
│   ├── storage.ts    # Data access layer
│   └── vite.ts       # Dev server setup
├── shared/           # Shared code (schemas, types)
└── migrations/       # Database migrations
```

### Authentication Pattern
- Client-side mock authentication via React Context
- Admin access determined by email pattern (contains "admin" or specific email)
- Ready for server-side session implementation (express-session, passport configured in dependencies)

### Key Design Decisions
1. **Monorepo Structure**: Client and server in single repository with shared TypeScript types
2. **Mock Data**: Product catalog stored in `client/src/lib/mockData.ts` for development
3. **Component Library**: Full shadcn/ui installation with Radix UI primitives
4. **Build Process**: Custom esbuild script bundles server dependencies for faster cold starts

## External Dependencies

### Database
- **PostgreSQL**: Required for production (Drizzle ORM configured)
- **Connection**: Via `DATABASE_URL` environment variable
- **Session Store**: connect-pg-simple for session persistence

### Frontend Libraries
- React Day Picker for calendar components
- Embla Carousel for image carousels
- react-hook-form with Zod validation
- Recharts for admin dashboard charts

### Development Tools
- Replit-specific Vite plugins (cartographer, dev-banner, error overlay)
- Custom meta images plugin for OpenGraph tags

### Fonts (External)
- Google Fonts: Playfair Display, DM Sans

# Real-Time Chat Application

## Overview

This is a real-time chat application built with a modern web stack, featuring instant messaging, user presence tracking, and WebSocket-based real-time communication. The application provides a Slack/Discord-inspired chat interface where users can send messages, see who's online, and experience seamless real-time updates.

The system uses Replit Auth for authentication, PostgreSQL for data persistence, and WebSockets for real-time bidirectional communication between clients and server.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **React 18** with TypeScript for the UI layer
- **Vite** as the build tool and development server
- **Wouter** for client-side routing
- **TanStack Query** for server state management and caching
- **shadcn/ui** components built on Radix UI primitives
- **Tailwind CSS** for styling with custom design tokens

**Design System:**
- Custom theme using CSS variables for light/dark mode support
- Consistent spacing framework (2, 4, 8, 12, 16px units)
- Typography: Inter for body text, JetBrains Mono for timestamps
- Three-panel responsive layout (sidebar, chat area, info panel)
- Mobile-first responsive breakpoints

**State Management:**
- TanStack Query handles server state with background refetching
- WebSocket connection managed in main Chat component
- Local React state for UI-specific data (mobile menu toggle, message input)
- Query invalidation triggers on WebSocket message receipts

**Key Components:**
- `MessageBubble`: Displays individual messages with sender info and timestamps
- `MessageList`: Scrollable message feed with auto-scroll and loading states
- `MessageInput`: Auto-resizing textarea with keyboard shortcuts (Enter to send, Shift+Enter for newline)
- `UserList`: Shows online users with avatars and presence indicators

### Backend Architecture

**Technology Stack:**
- **Express.js** server with TypeScript
- **Drizzle ORM** for database operations
- **Neon Serverless PostgreSQL** as the database
- **WebSocket (ws library)** for real-time communication
- **Passport.js** with OpenID Connect for Replit Auth

**API Design:**
- RESTful endpoints for CRUD operations (`/api/messages`, `/api/auth/user`)
- Session-based authentication with PostgreSQL session store
- Middleware for authentication checks on protected routes
- Input validation using Zod schemas

**Real-Time Communication:**
- WebSocket server runs alongside HTTP server on same port
- Broadcasts new messages to all connected clients
- Handles user presence tracking (connect/disconnect events)
- Message format includes full user data for immediate display

**Database Schema:**
- `users` table: Stores user profiles from Replit Auth (id, email, firstName, lastName, profileImageUrl)
- `messages` table: Chat messages with content, userId (foreign key), and timestamp
- `sessions` table: Server-side session storage for authentication
- Relations defined using Drizzle ORM relations API

**Authentication Flow:**
1. Unauthenticated users see landing page
2. Login redirects to Replit OIDC provider
3. Callback creates/updates user record in database
4. Session cookie maintains authentication state
5. Protected routes check session via middleware

### External Dependencies

**Authentication:**
- **Replit Auth (OpenID Connect)**: OAuth provider for user authentication
- Environment variables required: `ISSUER_URL`, `REPL_ID`, `SESSION_SECRET`

**Database:**
- **Neon Serverless PostgreSQL**: Managed PostgreSQL database
- Connection via `@neondatabase/serverless` package with WebSocket support
- Environment variable required: `DATABASE_URL`
- Session store: `connect-pg-simple` for PostgreSQL-backed sessions

**Third-Party UI Libraries:**
- **Radix UI**: Headless component primitives (dialogs, dropdowns, avatars, etc.)
- **shadcn/ui**: Pre-styled components built on Radix
- **Lucide React**: Icon library
- **cmdk**: Command palette component
- **date-fns**: Date formatting and manipulation

**Build and Development:**
- **Vite**: Development server with HMR and production builds
- **esbuild**: Server-side bundling for production
- **tsx**: TypeScript execution for development server
- **Tailwind CSS**: Utility-first CSS framework with PostCSS

**Validation and Schema:**
- **Zod**: Runtime type validation for API inputs and database schemas
- **drizzle-zod**: Generates Zod schemas from Drizzle ORM schemas
- **@hookform/resolvers**: Form validation integration

**Development Tools (Replit-specific):**
- `@replit/vite-plugin-runtime-error-modal`: Error overlay in development
- `@replit/vite-plugin-cartographer`: Code navigation
- `@replit/vite-plugin-dev-banner`: Development environment indicator
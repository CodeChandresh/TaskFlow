# TaskFlow - Collaborative Task Manager

Language: TypeScript

## Description
Full-stack SaaS task management platform with real-time collaboration, 
role-based access control, and Stripe billing integration. 
Demonstrates: full-stack architecture, auth, payments, real-time features.

## Dependencies
- next
- react
- react-dom
- @prisma/client
- @auth/prisma-adapter
- next-auth
- stripe
- socket.io
- socket.io-client
- tailwindcss
- @radix-ui/react-dialog
- zod
- react-hook-form
- @hookform/resolvers
- date-fns
- lucide-react

## Requirements
- Next.js 15 App Router with server components
- OAuth 2.0 + email/password auth via NextAuth.js v5
- Role-based access: Admin, Manager, Member
- Real-time task updates via Socket.IO
- Stripe subscription billing with webhook handling
- Prisma ORM with PostgreSQL
- Zod validation on client and server
- Optimistic UI updates
- Dark/light theme toggle
- Responsive mobile-first design
- Error boundaries and loading states

## Files

### File: `package.json`
Standard Next.js project with all dependencies and scripts

### File: `prisma/schema.prisma`
Models: User, Account, Session, Workspace, Project, Task, Subscription, ActivityLog

### File: `.env.example`
All required environment variables with comments

### File: `src/app/layout.tsx`
Root layout with providers (auth, theme, socket)

### File: `src/app/page.tsx`
Landing page with hero, features grid, pricing cards, CTA

### File: `src/app/dashboard/page.tsx`
Dashboard with sidebar, project list, recent tasks, activity feed

### File: `src/app/dashboard/projects/[id]/page.tsx`
Project detail with kanban board, task creation, real-time updates

### File: `src/components/kanban-board.tsx`
Drag-and-drop kanban with @hello-pangea/dnd, optimistic updates

### File: `src/components/task-card.tsx`
Task card with priority badge, assignee avatar, due date, edit menu

### File: `src/components/create-task-dialog.tsx`
Modal form with react-hook-form, Zod validation, member assignment

### File: `src/lib/auth.ts`
NextAuth.js configuration with Prisma adapter, credentials provider

### File: `src/lib/prisma.ts`
Singleton Prisma client with connection pooling

### File: `src/lib/stripe.ts`
Stripe initialization, checkout session creation, webhook verification

### File: `src/lib/socket.ts`
Socket.IO server setup with room-based project channels

### File: `src/hooks/use-socket.ts`
Custom hook for Socket.IO client with auto-reconnect, typing

### File: `src/middleware.ts`
Route protection, role-based redirects, auth checks

### File: `src/types/index.ts`
Shared TypeScript interfaces and Zod schemas

### File: `docker-compose.yml`
PostgreSQL + Redis (for Socket.IO adapter)

### File: `README.md`
Setup instructions, env var guide, architecture diagram placeholder

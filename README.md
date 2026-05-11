# AcadLink - Student Utility App

A multi-purpose app for university students featuring:
- Timetable management (student-created events)
- Notes and past questions sharing
- Announcements (classes, strikes, exams)
- Find classmates
- Chat / discussion groups
- Admin panel for content validation and issue management

## Tech Stack

- **Framework**: Next.js 16.2.4 (TypeScript)
- **Styling**: Tailwind CSS + shadcn/ui
- **Calendar**: FullCalendar
- **Icons**: Heroicons
- **UI Components**: Headless UI
- **State Management**: React Hooks (useState, useEffect)
- **API**: Next.js API Routes (in-memory storage for MVP)
- **Authentication**: Mock auth utility (replace with NextAuth in production)

## Project Structure

```
src/
├── app/
│   ├── (dashboard)/          # Dashboard routes (protected)
│   │   ├── layout.tsx        # Dashboard layout
│   │   ├── page.tsx          # Dashboard homepage
│   │   └── timetable/        # Timetable feature
│   │       ├── page.tsx      # Timetable calendar view
│   │       └── components/   # Timetable components
│   │           └── AddEventModal.tsx
│   ├── admin/                # Admin panel routes
│   │   ├── layout.tsx        # Admin layout (with role protection)
│   │   ├── page.tsx          # Admin dashboard
│   │   ├── notes/            # Notes validation
│   │   │   └── page.tsx
│   │   ├── announcements/    # Announcements validation
│   │   │   └── page.tsx
│   │   └── reports/          # Reports moderation
│   │       └── page.tsx
│   ├── api/                  # API routes
│   │   └── timetable/        # Timetable CRUD operations
│   │       └── route.ts
│   └── page.tsx              # Root page (redirects to dashboard)
├── components/
│   └── timetable/            # Shared timetable components
│       └── AddEventModal.tsx
├── lib/                      # Utilities
│   └── auth.ts               # Mock auth and role checking
└── styles/                   # Global styles (Tailwind)
```

## Features Implemented

### 1. Timetable Management
- Student-created events (not tied to official SIS)
- Weekly calendar view with time grid
- Drag-and-drop event resizing/moving
- Recurring events (weekly pattern)
- Color-coded events
- Modal for adding/editing events with:
  - Title, start/end time
  - Repeat options (none/weekly)
  - Day-of-week selection for weekly recurrence
  - Color picker
  - Location and notes fields
- Optimistic UI updates
- API endpoints for CRUD operations

### 2. Admin Panel
- Role-based access control (admin only)
- Dashboard with statistics overview
- Notes validation queue:
  - Preview pending notes
  - Approve/reject actions
  - File metadata display
- Announcements validation:
  - Content preview
  - Priority-based styling
  - Approve/reject actions
- Reports moderation:
  - View user reports
  - Mark as resolved/escalate
  - Status tracking

### 3. Authentication & Authorization
- Mock auth utility returning admin user for development
- Role checking utility (`isAdmin()`)
- Protected admin routes (redirects non-admin users)
- Dashboard header showing user info and admin link

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   - Copy `.env.example` to `.env.local`
   - Set `DATABASE_URL` from your hosted Postgres provider (Neon/Supabase/etc.)

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

4. Login as admin (mock):
   - The app currently uses a mock auth that returns an admin user
   - Access admin panel at [http://localhost:3000/admin](http://localhost:3000/admin)

## API Endpoints

### Timetable Events
- `GET /api/timetable?userId=:userId` - Get events for a user
- `POST /api/timetable` - Create event (requires `userId` in JSON body)
- `DELETE /api/timetable?id=:id&userId=:userId` - Delete event by ID (scoped to user)

## Next Steps for Production

1. **Authentication**: Replace mock auth with NextAuth.js (supporting university email/SSO)
2. **Database**: Use hosted PostgreSQL (Prisma ORM)
3. **File Storage**: Add file upload handling for notes (using AWS S3 or similar)
4. **Real-time Features**: Implement chat with Socket.io or Firebase Realtime Database
5. **Official Timetable Sync**: Add iCal/API integration for university schedules
6. **Enhanced Validation**: Add more sophisticated moderation tools and reporting
7. **Testing**: Add unit and integration tests (Jest, React Testing Library)
8. **Deployment**: Optimize for Vercel or similar platform

## Design Decisions

- **Student-Created Timetable**: Allows personalization beyond official schedules (includes study blocks, jobs, etc.)
- **Moderation-First Approach**: Admin validation ensures content quality and safety
- **Mobile-First**: Tailwind CSS ensures responsive design across devices
- **Extensible Architecture**: Clear separation of concerns between features
- **Optimistic UI**: Immediate feedback for better user experience

## Screenshots (Conceptual)

[Dashboard] Feature cards for Timetable, Notes, Chat
[Timetable] Weekly calendar with colored event blocks
[Add Event] Form with time pickers, repeat options, color selector
[Admin Dashboard] Statistics cards and recent activity feed
[Validation Queues] List view with approve/reject actions and previews

---

Built with ❤️ for university students seeking a unified academic experience.

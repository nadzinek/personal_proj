# StudySync AI

AI-Powered Student Productivity Platform

## Overview

StudySync AI helps students manage schedules, tasks, and receive AI-generated study plans. The system features four actor types: Student, Administrator, AI Assistant, and System Manager.

## Architecture

This project follows a monorepo structure with separate frontend and backend applications:

```
studysync-ai/
├── apps/
│   ├── web/          # Next.js frontend application
│   └── api/          # Node.js/Express backend API
├── packages/
│   └── shared-types/ # Shared TypeScript types
└── .github/          # CI/CD workflows
```

## Tech Stack

### Frontend
- **Framework**: Next.js 14 + React 18
- **Styling**: Tailwind CSS
- **State Management**: React Query + Zustand
- **Build Tool**: TypeScript

### Backend
- **Runtime**: Node.js 20
- **Framework**: Express.js
- **Database**: PostgreSQL
- **Cache**: Redis
- **Authentication**: JWT
- **AI Provider**: Claude API (Anthropic)

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL 15+
- Redis 7+
- npm 9+

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/nadzinek/personal_proj.git
   cd personal_proj
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start local services**
   ```bash
   docker-compose up -d
   ```

4. **Configure environment variables**
   ```bash
   cp apps/api/.env.example apps/api/.env
   # Edit apps/api/.env with your configuration
   ```

5. **Run development servers**
   ```bash
   npm run dev
   ```

The frontend will be available at `http://localhost:3000` and the API at `http://localhost:3001`.

## Development Scripts

- `npm run dev` - Start both frontend and backend in development mode
- `npm run dev:web` - Start only the frontend
- `npm run dev:api` - Start only the backend
- `npm run build` - Build all packages
- `npm run lint` - Lint all packages
- `npm run type-check` - Type check all packages
- `npm run test` - Run all tests

## API Documentation

Base URL: `http://localhost:3001/api/v1`

### Authentication Endpoints
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `POST /auth/refresh` - Refresh access token
- `POST /auth/logout` - Logout user

### User Endpoints
- `GET /users/me` - Get current user profile
- `PATCH /users/me` - Update user profile
- `GET /users` - List all users (admin only)

### Schedule Endpoints
- `GET /schedules` - List user schedules
- `POST /schedules` - Create schedule entry
- `PUT /schedules/:id` - Update schedule entry
- `DELETE /schedules/:id` - Delete schedule entry

### Task Endpoints
- `GET /tasks` - List user tasks
- `POST /tasks` - Create task
- `PUT /tasks/:id` - Update task
- `DELETE /tasks/:id` - Delete task

### AI Endpoints
- `POST /ai/generate-plan` - Generate AI study plan
- `GET /ai/plans/:id` - Get AI plan details
- `POST /ai/plans/:id/approve` - Approve AI plan
- `POST /ai/plans/:id/reject` - Reject AI plan
- `PATCH /ai/plans/:id/items/:itemId` - Edit AI plan item

### Admin Endpoints
- `GET /admin/activity-log` - View system activity
- `GET /admin/stats` - View usage statistics
- `PUT /admin/content/:id` - Update app content

## Deployment

### Frontend (Vercel)
The frontend is automatically deployed to Vercel via GitHub Actions when pushing to the main branch.

### Backend (Render)
The backend is automatically deployed to Render via GitHub Actions when pushing to the main branch.

## License

This project is part of a university capstone project.

## Contributing

This is a student project. For questions or feedback, please contact the development team.

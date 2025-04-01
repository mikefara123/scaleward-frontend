# EZPZ

EZPZ is a modern project management application built with Next.js, TypeScript, and TanStack Query. It provides a clean, intuitive interface for managing projects, tasks, and team collaboration.

## Features

- **Project Management**: Create, edit, and organize projects
- **Task Tracking**: Manage tasks with priorities, types, and statuses
- **Team Collaboration**: Assign tasks to team members
- **Real-time Updates**: Stay synchronized with your team's progress
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **Frontend**: Next.js, React, TypeScript, TailwindCSS
- **State Management**: TanStack Query, Zustand
- **UI Components**: Shadcn UI
- **Authentication**: JWT with cookies
- **Package Manager**: pnpm

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- pnpm 8.x or higher

### Installation

1. Clone the repository:

```bash
git clone https://gitlab.webcentriq.com/felixin-dev/ezpz/frontend/ezpz-fe.git
cd ezpz-fe
```

2. Install dependencies with pnpm:

```bash
pnpm install
```

3. Set up environment variables:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration values.

### Development

Run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

### Building for Production

Build the application:

```bash
pnpm build
```

Start the production server:

```bash
pnpm start
```

## Project Structure

```
ezpz/
├── app/
│   ├── (auth)/            # Authentication routes
│   ├── (dashboard)/       # Dashboard and protected routes
│   ├── (landing)/         # Landing page and public routes
│   ├── _components/       # App-wide components
        ├── ui/              # Shadcn UI components
│       ├── sidebar/         # Sidebar components
│       └── data-table/      # Table components
│   ├── _constants/        # App-wide constants
│   ├── _hooks/           # App-wide hooks
│   ├── _lib/             # App-wide utilities
│   ├── _services/        # API services and configurations
│   ├── _store/           # Zustand store configurations
│   ├── _types/           # App-wide TypeScript types
│   ├── api/              # API routes
│   └── layout.tsx        # Root layout
├── public/              # Static assets
```

## Commands

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint
- `pnpm prepare` - Prepare husky config

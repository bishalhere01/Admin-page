# Admin Dashboard Assessment

A modern, responsive, and efficient admin dashboard built with Next.js, Material UI (MUI), and Zustand.

## Features

- **Authentication**: Secure login using NextAuth.js connected to DummyJSON API.
- **User Management**:
  - Responsive table list with pagination.
  - Search functionality.
  - Detailed single user profile view.
- **Product Catalog**:
  - Grid layout with category filtering.
  - Search functionality.
  - Detailed product view with image gallery/carousel.
- **State Management**: Optimized with Zustand (persisted auth state).
- **Responsive UI**: Fully accessible on mobile and desktop using MUI components.

## Tech Stack

- **Framework**: Next.js 15+ (App Router)
- **UI Library**: Material UI (MUI)
- **State Management**: Zustand
- **Auth**: NextAuth.js
- **Icons**: MUI Icons

## Setup Instructions

1. **Clone the repository**:

   ```bash
   git clone <your-repo-link>
   cd my-app
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Environment Variables**:
   Create a `.env.local` file in the `my-app` directory:

   ```env
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your_random_secret_here
   ```

4. **Run the development server**:

   ```bash
   npm run dev
   ```

5. **Login Credentials**:
   - **Username**: `emilys`
   - **Password**: `emilyspass`

## State Management Choice

**Zustand** was chosen for this project for its simplicity and performance. Unlike Redux, it requires minimal boilerplate and avoids deeply nested context providers. It also handles asynchronous API calls natively within the store actions and allows for easy persistence (used here for keeping the user session).

## Caching Strategy

We implemented a client-side caching strategy using Zustand.

- **Persistent Caching**: Authentication tokens and basic user info are stored in `localStorage` via Zustand middleware to maintain state across page refreshes.
- **In-Memory Caching**: List results are kept in the Zustand store to reduce redundant API calls during rapid navigation between dashboard views.

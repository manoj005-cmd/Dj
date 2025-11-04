# ClientFlowPro

A full-stack application built with TypeScript, React, Vite, and Express.

## Prerequisites

- Node.js (v16 or higher)
- npm (Node Package Manager)

## Getting Started

Follow these steps to run the project locally:

1. **Install Dependencies**
   ```bash
   # Navigate to the project directory
   cd ClientFlowPro

   # Install all required dependencies
   npm install
   ```

2. **Development Mode**

   You'll need to run both the backend and frontend servers in separate terminal windows:

   **Terminal 1 - Backend Server:**
   ```bash
   # Start the backend server
   npx cross-env NODE_ENV=development tsx server/index.ts
   ```
   The backend server will start on http://localhost:5000

   **Terminal 2 - Frontend Development Server:**
   ```bash
   # Start the Vite development server
   npx vite
   ```
   The frontend development server will start on http://localhost:5173

3. **Accessing the Application**
   - Open your web browser and navigate to http://localhost:5173
   - The frontend will automatically proxy API requests to the backend server

## Project Structure

```
ClientFlowPro/
├── client/           # Frontend React application
├── server/           # Backend Express server
└── shared/           # Shared types and utilities
```

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run start` - Run the production server
- `npm run check` - Run TypeScript type checking

## Technologies Used

- Frontend:
  - React
  - TypeScript
  - Vite
  - Tailwind CSS
  - Radix UI Components

- Backend:
  - Express.js
  - TypeScript
  - Node.js

## Development Notes

- The application uses ESM modules
- Backend API endpoints are prefixed with `/api`
- Frontend development server includes HMR (Hot Module Replacement)
- TypeScript configuration is set up for both frontend and backend
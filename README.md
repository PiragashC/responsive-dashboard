# Responsive Dashboard

This project is a responsive dashboard built with Next.js (App Router), TypeScript, and Material UI (MUI).

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **UI Library:** Material UI (MUI) v6
- **Styling:** Emotion (MUI's default style engine)

## Setup Instructions

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  **Open the application:**
    Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## Architectural Choices

-   **Next.js App Router:** Latest Next.js features for improved routing and server-side rendering capabilities.
-   **MUI Integration:** Implemented a `ThemeRegistry` component to handle Emotion's cache generation and style injection.
-   **Component Structure:**
    -   `Dashboard`: The main component that manages state and layout.
    -   `Sidebar` & `BottomNav`: Responsive navigation components that conditionally render based on screen size (Sidebar for desktop, BottomNav for mobile).
    -   `DetailView`: Component for displaying tile details(Dialog for desktop, Drawer for mobile) using the `useMediaQuery` hook.
-   **Data Fetching:**
    -   Implemented **TanStack Query (React Query)** for server state management, caching, and revalidation.
    -   Implemented API Route Handlers (`/api/tiles` and `/api/tiles/[id]`) to simulate backend endpoints with artificial delay.
-   **Responsive Design:** Use MUI's Grid system and responsive utility props (`sx`, `useMediaQuery`)
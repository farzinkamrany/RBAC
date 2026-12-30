# Role-Based Access Control (RBAC) Dashboard

A modular **React 18 + TypeScript** admin dashboard demonstrating scalable **Role-Based Access Control (RBAC)** architecture with dynamic module registration, permission-gated routes, Zustand state management, and Vitest unit tests.

## Features

- **Role-based authentication & access control** (`Admin` / `User`)
- **Permission-gated routing** using React Router v6 and `ProtectedRoute`
- **Dynamic module auto-loading** via `import.meta.glob` (`core/loadModules.tsx`)
- **Centralized registries** for modules (`core/moduleRegistry.ts`) and permissions (`core/permissionRegistry.ts`)
- **Users module** (`UserList`, `UserForm`) restricted to authorized roles
- **Products module** (`ProductList`, `ProductDetail`, `ProductEdit`) with multi-image preview and modal lightbox
- **Responsive UI** styled with Tailwind CSS
- **Automated tests** using Vitest and React Testing Library

## Tech Stack

- **Core:** React 18, TypeScript 5, Vite 4
- **Routing:** React Router v6
- **State:** Zustand
- **Styling:** Tailwind CSS 3, PostCSS
- **Testing:** Vitest, React Testing Library, `@testing-library/jest-dom`

## Architecture

Each domain feature lives under `src/modules/<feature>/` as a self-contained unit exporting its own routes, permissions, and registration entry point:

```text
src/
├── app/
│   ├── permissions.ts
│   ├── routes.tsx
│   └── store.ts                # Zustand app store
├── components/
│   ├── Modal.tsx
│   ├── ProtectedRoute.tsx      # Permission & role guard
│   └── Unauthorized.tsx
├── core/
│   ├── loadModules.tsx         # Auto-discovers modules via import.meta.glob
│   ├── moduleRegistry.ts
│   ├── permissionRegistry.ts
│   └── routes/
├── modules/
│   ├── products/               # components, permissions, routes, index
│   └── users/                  # components, permissions, routes, index
├── pages/
│   └── Home.tsx
└── tests/
    ├── ProductList.test.tsx
    └── UserList.test.tsx
```

## Getting Started

```bash
git clone https://github.com/farzinkamrany/RBAC.git
cd RBAC
npm install
npm run dev
```

## Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite development server |
| `npm run build` | Build production bundle |
| `npm run preview` | Preview production build locally |
| `npm test` | Run Vitest unit tests |

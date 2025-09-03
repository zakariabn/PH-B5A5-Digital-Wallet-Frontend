## Wallet Management Client

A modern React + TypeScript application bootstrapped with Vite for managing wallet-related features. It uses Tailwind CSS for styling, React Router for routing, Redux Toolkit for state management, and a set of high-quality UI/utilities.

### Tech Stack

- **Framework**: React 19, TypeScript, Vite 7
- **Styling**: Tailwind CSS 4
- **Routing**: React Router 7
- **State**: Redux Toolkit, React Redux
- **Forms & Validation**: React Hook Form, Zod, @hookform/resolvers
- **UI/UX**: Radix UI primitives, Lucide icons, Sonner toasts
- **Tables & Charts**: TanStack Table, Recharts
- **HTTP**: Axios

### Minimal Folder Structure

```text
wallet-management-client/
├─ index.html
├─ public/
├─ src/
│  ├─ main.tsx
│  ├─ App.tsx
│  ├─ index.css
│  ├─ assets/
│  ├─ components/
│  ├─ pages/
│  ├─ routes/
│  ├─ redux/
│  ├─ hooks/
│  ├─ context/
│  ├─ providers/
│  ├─ utils/
│  ├─ types/
│  ├─ config/
│  └─ lib/
├─ vite.config.ts
├─ tsconfig.json
├─ tsconfig.app.json
├─ eslint.config.js
├─ package.json
└─ pnpm-lock.yaml
```

Note: Import alias `@` resolves to `./src` (see `vite.config.ts`).

### Getting Started

Prerequisites:

- Node.js 18+
- pnpm (recommended)

Install dependencies:

```bash
pnpm install
```

Run the development server:

```bash
pnpm dev
```

Type-check and build for production:

```bash
pnpm build
```

Preview the production build locally:

```bash
pnpm preview
```

Lint the codebase:

```bash
pnpm lint
```

### Environment

If the app requires environment variables, create a `.env` at the project root and reference them via `import.meta.env`. Keep secrets out of version control.

### Conventions

- Use the `@` alias for imports from `src`
- Prefer function components and hooks
- Keep UI components in `src/components` and pages in `src/pages`
- Place shared logic in `src/lib` or `src/utils`
- Centralize API calls and slices under `src/redux`
-

### Features and Pages

- Public
  - Landing
  - Feature
  - About
  - FAQ
  - APP (Personal and Agent user specific)
- Wallet App
  - Home, Wallet details, QR Pay
  - Send Money, Cash Out, Top Up (Personal Role)
  - Cash In (Agent role)
  - View Own Transactions
  - Pay Bills (under development), Request Money (under development)
- Dashboard
  - User (Personal & Agent) : Manage Account, Update Password.
  - Admin: Overview, Manage Users, Manage Agent, View Transactions, etc.

### Roles & Access

- Roles: `ADMIN`, `AGENT`, `PERSONAL`
- Access highlights:
  - PERSONAL: Wallet home/details/QR, Send Money, Cash Out, Top Up, View transactions, User dashboard
  - AGENT: Wallet home/details/QR, Send Money, Cash In, View transactions, User dashboard
  - ADMIN: Admin dashboard (Overview, Manage Users, Manage Agent, View Transactions); also has access to User dashboard

### License

Copyright © 2025. All rights reserved.

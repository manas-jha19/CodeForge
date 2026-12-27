<div align="center">

# CodeForge

**An online DSA practice and code execution platform built with Next.js, Prisma, Clerk, and Judge0.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-codeforge--two--jade.vercel.app-2563EB?style=for-the-badge&logo=vercel&logoColor=white)](https://codeforge-two-jade.vercel.app)

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?style=flat-square&logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Clerk](https://img.shields.io/badge/Auth-Clerk-6C47FF?style=flat-square&logo=clerk&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)

[Try It Live](#try-it-live) · [Screenshots](#screenshots) · [Features](#features) · [Architecture](#architecture) · [Project Structure](#project-structure) · [Local Setup](#local-setup)

</div>

---

## About

**CodeForge** is a full-stack coding platform for practicing Data Structures & Algorithms. Users can filter problems by difficulty and topic, write and run solutions in **JavaScript**, **Python**, and **Java** inside a split-pane Monaco editor backed by **Judge0**, save questions into custom playlists, and track solved counts, past submissions, and coding activity from their profile.

Admin accounts also get access to a role-gated problem authoring page (`/create-problem`) with Zod validation to publish new problems, starter templates, and test cases.

- **Live:** [codeforge-two-jade.vercel.app](https://codeforge-two-jade.vercel.app)
- **Repo:** [github.com/manas-jha19/CodeForge](https://github.com/manas-jha19/CodeForge)

---

## Try It Live

1. **Browse problems:** Open [codeforge-two-jade.vercel.app/problems](https://codeforge-two-jade.vercel.app/problems) (no sign-in required) to test search, difficulty filters, and topic tags.
2. **Open the workspace:** Click any challenge to inspect the split-pane IDE (`/problems/[id]`), switch between JavaScript, Python, and Java starter code, and toggle dark/light mode.
3. **Run & save progress:** Sign in with Clerk to execute solutions on Judge0, create custom playlists, and view saved verdicts in `/profile`.

---

## Screenshots

|                   Landing Page                   |                     Problem Catalog                      |
| :----------------------------------------------: | :------------------------------------------------------: |
| ![CodeForge Home](./public/screenshots/home.png) | ![CodeForge Problems](./public/screenshots/problems.png) |

|                Split-Pane IDE Workspace                |                   Developer Profile                    |
| :----------------------------------------------------: | :----------------------------------------------------: |
| ![CodeForge IDE](./public/screenshots/problem-ide.png) | ![CodeForge Profile](./public/screenshots/profile.png) |

---

## Features

### Coding Workspace (`/problems/[id]`)

- Full-viewport split layout where problem description, examples, constraints, hints, editorial, and past submissions scroll independently on the left, with **Monaco Editor** and the test console on the right.
- Runs **JavaScript**, **Python**, and **Java** code through Judge0 and displays per-test-case pass/fail status, stdout/stderr output, runtime, and memory usage.
- Dark and light themes with a matched dark Monaco editor theme.

### Problem Catalog & Playlists (`/problems`, `/playlists/[id]`)

- Search by title and filter by difficulty (`Easy`, `Medium`, `Hard`) or topic tags, with pagination and live solved-progress bars.
- Create custom study playlists (for example, _Interview Essentials_) and bookmark problems directly from the table.

### Developer Profile (`/profile`)

- Shows solved counts across difficulty levels, overall acceptance rate, languages used, and a 6-month GitHub-style activity calendar.
- Groups submission history by problem with `All`, `Accepted`, and `Attempted` filters, including runtime, memory, and submitted code.

### Authentication & Admin Studio (`/create-problem`)

- Clerk authentication with non-blocking server-side user syncing into PostgreSQL.
- Role-protected form for admins to add problems with starter code, reference solutions, constraints, tags, and test cases validated with **Zod**.

---

## Routes & Access

| Route                       | Type | Access        | Purpose                                                     |
| :-------------------------- | :--- | :------------ | :---------------------------------------------------------- |
| `/`                         | Page | Public        | Landing page with workspace preview                         |
| `/problems`                 | Page | Public / Auth | Filterable DSA problem table with solved indicators         |
| `/problems/[id]`            | Page | Public / Auth | Split-pane Monaco IDE and Judge0 runner                     |
| `/playlists/[id]`           | Page | Auth          | Saved problems inside a playlist                            |
| `/profile`                  | Page | Auth          | Solved stats, activity calendar, submissions, and playlists |
| `/about`                    | Page | Public        | Project overview and stack                                  |
| `/create-problem`           | Page | `ADMIN`       | Problem authoring studio                                    |
| `/sign-in`, `/sign-up`      | Page | Public        | Clerk auth pages                                            |
| `/api/create-problem`       | API  | `ADMIN`       | Validates and stores new problems                           |
| `/api/playlist`             | API  | Auth          | Creates and lists user playlists                            |
| `/api/playlist/add-problem` | API  | Auth          | Adds a problem to a playlist                                |

---

## Tech Stack

| Area                   | Stack                                                        |
| :--------------------- | :----------------------------------------------------------- |
| **Framework**          | Next.js 16 (App Router, Server Actions, Turbopack)           |
| **Language**           | TypeScript                                                   |
| **UI & Styling**       | Tailwind CSS 4, shadcn/ui, Lucide Icons, Sonner, next-themes |
| **Editor**             | Monaco Editor (`@monaco-editor/react`)                       |
| **Code Execution**     | Judge0 API                                                   |
| **Database & ORM**     | PostgreSQL (Neon) + Prisma 7 (`@prisma/adapter-pg`)          |
| **Auth**               | Clerk (`@clerk/nextjs`)                                      |
| **Forms & Validation** | React Hook Form, Zod                                         |
| **Hosting**            | Vercel                                                       |

---

## Architecture

### Code Execution Flow

```text
Browser (Monaco Editor)
   │  Sends { sourceCode, languageId, problemId }
   ▼
Server Action: executeCode (modules/actions/index.ts)
   ├── 1. Verifies the signed-in Clerk user
   ├── 2. Fetches test cases for the problem from PostgreSQL via Prisma
   ├── 3. Sends batch submission to Judge0 and polls until finished
   ├── 4. Compares stdout against expected output and records runtime/memory
   └── 5. Stores Submission, TestCasesResult, and ProblemSolved rows
```

### Key Implementation Notes

- **Server-side test case lookup:** Moved test case loading into `executeCode` via Prisma instead of trusting `stdin` and `expected_outputs` sent from the browser.
- **Public query filtering:** Excluded `referenceSolutions` and internal author fields from `getProblemById`, and added an auth guard before querying user submissions.
- **Next.js 16 prerender fixes with Clerk:** Kept `currentUser()` lookups outside `try/catch` blocks and wrapped `onBoardUser()` inside `<Suspense>` so builds prerender cleanly without `headers()` rejection errors.
- **Prisma 7 + Neon on Vercel:** Configured `@prisma/adapter-pg` along with `postinstall` and `build` scripts (`prisma generate && next build`) for serverless deployments.

---

## Database Schema

PostgreSQL (Neon) managed with Prisma 7 across 7 models with cascade deletes and composite unique constraints:

| Model               | Role                                                           | Key Constraints / Relations                      |
| :------------------ | :------------------------------------------------------------- | :----------------------------------------------- |
| `User`              | Synced Clerk user and `USER` / `ADMIN` role                    | Unique `clerkId`, `username`, `email`            |
| `Problem`           | Statement, difficulty, tags, constraints, snippets, test cases | Linked to `User`, `Submission`, `ProblemSolved`  |
| `Submission`        | Submitted code, language, verdict, runtime, memory             | Linked to `User`, `Problem`, `TestCasesResult[]` |
| `TestCasesResult`   | Per-case stdout, expected output, pass status, runtime/memory  | Belongs to `Submission`                          |
| `ProblemSolved`     | Tracks unique solved problems per user                         | `@@unique([userId, problemId])`                  |
| `Playlist`          | User-created study sheets                                      | `@@unique([name, userId])`                       |
| `ProblemInPlaylist` | Join table linking problems to playlists                       | Connects `Playlist` and `Problem`                |

---

## Project Structure

<details>
<summary><strong>View Full Project Structure</strong></summary>

```text
CodeForge/
├── app/
│   ├── (auth)/
│   │   ├── layout.tsx
│   │   ├── sign-in/[[...sign-in]]/page.tsx
│   │   └── sign-up/[[...sign-up]]/page.tsx
│   ├── (root)/
│   │   ├── layout.tsx                    # Shared layout with role-aware Navbar
│   │   ├── page.tsx                      # Landing page
│   │   ├── about/page.tsx                # About page
│   │   ├── playlists/[id]/page.tsx       # Playlist detail view
│   │   ├── problems/page.tsx             # Problem catalog
│   │   └── profile/page.tsx              # Profile, stats & submission history
│   ├── api/
│   │   ├── create-problem/route.ts       # Admin problem creation endpoint
│   │   └── playlist/
│   │       ├── route.ts                  # Playlist CRUD endpoint
│   │       └── add-problem/route.ts      # Add problem to playlist
│   ├── create-problem/page.tsx           # Admin authoring studio
│   ├── problems/[id]/page.tsx            # Full-screen IDE workspace
│   ├── globals.css
│   └── layout.tsx                        # Root layout (Clerk, Theme, Fonts)
├── components/
│   ├── ui/                               # shadcn/ui components
│   ├── loading-spinner.tsx               # Route loaders
│   └── mode-toggler.tsx                  # Dark / light theme toggle
├── hooks/
│   ├── use-create-problem.ts             # Problem form state & submission
│   ├── use-editor.ts                     # Language state & Judge0 runner
│   ├── use-highlighted-code.ts           # Syntax highlighting hook
│   └── use-mobile.ts                     # Mobile breakpoint hook
├── lib/
│   ├── db.ts                             # Prisma client singleton
│   ├── highlighter.tsx                   # Code syntax renderer
│   ├── judge0.ts                         # Judge0 batch submit & polling helpers
│   ├── types.ts                          # Shared TypeScript interfaces
│   └── utils.ts                          # Class name utility
├── modules/
│   ├── actions/index.ts                  # Server Actions (problems, executeCode, submissions)
│   ├── auth/actions/index.ts             # Clerk onboarding, role check & profile query
│   ├── home/components/navbar.tsx        # Floating navbar
│   ├── playlists/                        # Playlist hooks & modals
│   ├── problems/
│   │   ├── components/                   # Table, filters, IDE panels & create-problem form
│   │   ├── constant/                     # Editor options, languages & sample problems
│   │   ├── hooks/                        # Filtering, pagination, problem & submission hooks
│   │   └── schema/index.ts               # Zod validation schema
│   └── profile/components/               # Profile header, stats, heatmap, submissions & playlists
├── prisma/
│   ├── schema.prisma                     # PostgreSQL schema
│   └── seed.ts                           # Seed script for starter DSA problems
├── providers/
│   └── theme-provider.tsx                # next-themes provider
├── public/
│   └── screenshots/                      # README preview images
├── prisma7.config.ts                     # Prisma 7 config
└── package.json
```

</details>

---

## Local Setup

### Prerequisites

- Node.js 20+
- PostgreSQL database (local or [Neon](https://neon.tech))
- [Clerk](https://clerk.com) account
- Judge0 API endpoint and key

### 1. Clone and install

```bash
git clone https://github.com/manas-jha19/CodeForge.git
cd CodeForge
npm install
```

### 2. Environment variables

Create a `.env` file in the root directory:

```env
# PostgreSQL (Neon or local)
DATABASE_URL="postgresql://username:password@host:5432/codeforge?sslmode=require"

# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_your_publishable_key"
CLERK_SECRET_KEY="sk_test_your_secret_key"
NEXT_PUBLIC_CLERK_SIGN_IN_URL="/sign-in"
NEXT_PUBLIC_CLERK_SIGN_UP_URL="/sign-up"

# Judge0 Code Execution API
JUDGE0_API_URL="https://your-judge0-endpoint"
JUDGE0_API_KEY="your_judge0_api_key"
```

> Match the Judge0 variable names to the keys read in `lib/judge0.ts`. On Vercel, add values without surrounding quotes.

### 3. Setup database & seed starter problems

```bash
npx prisma generate
npx prisma db push

# Optional: seed 8 starter DSA problems (sign in once first so a user exists in DB)
npx tsx prisma/seed.ts
```

> New users default to the `USER` role. To test `/create-problem` locally, open `npx prisma studio` and change your user's `role` to `ADMIN`.

### 4. Start the app

With a cloud PostgreSQL URL (such as Neon) without local Docker:

```bash
npx next dev
```

With local Docker services (`docker-compose.yaml`):

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). To verify a production build:

```bash
npm run build
npm run start
```

---

## Author

**Manas Jha**

- **Live App:** [codeforge-two-jade.vercel.app](https://codeforge-two-jade.vercel.app)
- **GitHub:** [@manas-jha19](https://github.com/manas-jha19)
- **LinkedIn:** [linkedin.com/in/manas-jha1111](https://linkedin.com/in/manas-jha1111)

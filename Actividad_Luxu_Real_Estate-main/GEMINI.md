# LuxeEstate Project Context

Welcome to the **LuxeEstate** project, a premium real estate platform built with modern web technologies. This file provides the foundational context and instructions for AI agents and developers working on this codebase.

## 🚀 Project Overview

LuxeEstate is a high-end real estate application designed for property discovery, management, and viewing schedules. The project aims to provide a "sanctuary" finding experience for users with a clean, "Nordic" aesthetic.

- **Main Technologies:** Next.js 16 (App Router), React 19, Tailwind CSS 4, TypeScript.
- **Architecture:** Standard Next.js App Router structure.
- **Design Source:** Implementation is driven by high-fidelity mockups located in `prd/resources/`.

## 🛠️ Tech Stack & Configuration

- **Next.js:** 16.2.0 (Note: This version contains breaking changes compared to Next.js 13-15. Refer to `AGENTS.md` for warnings).
- **React:** 19.2.4 (Latest features like Server Components are central).
- **Styling:** Tailwind CSS 4 (using the `@import "tailwindcss";` pattern in `app/globals.css`).
- **Fonts:** Geist Sans and Geist Mono (Next.js native font optimization).
- **TypeScript:** Strict mode enabled.

## 📂 Key Directories

- `app/`: Main application code (App Router).
- `public/`: Static assets (images, icons).
- `prd/resources/`: **Critical Source Materials.** Contains HTML and PNG designs for:
  - Home/Discover Screen
  - Property Details
  - User Profiles
  - Property Management Dashboard
  - Add/Edit Property Form
  - Schedule Visit
  - Search Filters
- `.agents/skills/`: Specialized skills for AI agents.

## 🏗️ Development Workflow

### Building and Running

- **Development:** `npm run dev`
- **Build:** `npm run build`
- **Start Production:** `npm run start`
- **Linting:** `npm run lint`

### Implementation Strategy

1.  **Mockup Translation:** When implementing a new feature or page, refer to the corresponding directory in `prd/resources/`.
2.  **Tailwind 4:** Use Tailwind CSS 4 conventions. Be aware of the new `@theme` blocks in CSS.
3.  **Next.js 16 Patterns:** Expect changes in APIs and file structures. Always check if an API from training data (v13-15) still exists or has changed in v16.

## 📐 Development Conventions

- **Clean UI:** Maintain the premium, minimalist aesthetic defined in the mockups.
- **Accessibility:** Use semantic HTML and ensure high accessibility standards.
- **Typing:** Strict TypeScript is required for all new components.
- **Interactivity:** Use React 19's latest patterns for forms and client/server boundaries.

## ⚠️ Important Note for Agents

The project contains an `AGENTS.md` file which states:
> "This version [Next.js 16] has breaking changes — APIs, conventions, and file structure may all differ from your training data."

Always verify Next.js specific logic against the local environment or by reading project files before making assumptions.

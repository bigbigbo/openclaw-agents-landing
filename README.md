# OpenClaw Agents Landing

A polished bilingual Next.js landing page describing the OpenClaw agent stack running on this Mac.

The page covers:

- Main agents and their roles, tone, and typical tasks
- DevOps agents and operational responsibilities
- Gateway routing, Feishu/chat surfaces, and collaboration flow
- The local workspace model on `/Users/zxiaobo/Desktop/workspace`

## Stack

- Next.js 16
- React 19
- Tailwind CSS 4
- App Router

## Run locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Validate

Run the production build:

```bash
npm run build
```

The build script uses Next.js webpack mode for reliable local validation.

Start the production server locally:

```bash
npm run start
```

## Project summary

This project replaces the default starter page with a single-page bilingual experience built around:

- A strong hero section explaining OpenClaw on this Mac
- Dedicated sections for main agents and DevOps agents
- A collaboration loop showing how requests move from chat to execution
- Gateway and surface cards covering Feishu, local chat, and routing
- A local workspace section grounded in the current machine and repository layout

## Key files

- `app/page.tsx`: landing page content and section structure
- `app/globals.css`: design system, motion, and layout styling
- `app/layout.tsx`: metadata and root layout

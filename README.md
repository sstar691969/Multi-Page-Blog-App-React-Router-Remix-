# Multi-Page-Blog-App-React-Router-Remix-
Multi-Page Blog App (React Router / Remix)


William Anderson

AD312

Multi-Page Blog App (React Router / Remix)

Overview

This project is a **Multi-Page Blog Application (MPA)** built using **React Router (Remix)**.  
It demonstrates file-based routing, dynamic routing, navigation layout, and programmatic navigation.

The app transforms a simple static blog into a full multi-page experience with:

- Home page (list of blog posts)
- About page
- Dynamic post page (`/post/:postId`)
- Persistent navigation bar across all pages

---

Setup Instructions

1. Install Project

```bash
npx create-react-router@latest blog-remix-app
cd blog-remix-app
npm install

2. Run Development Server
npm run dev

Open browser:

http://localhost:5173

app/
│
├── data/
│   └── posts.js
│
├── routes/
│   ├── _index.tsx         # Home page
│   ├── about.tsx          # About page
│   └── post.$postId.tsx   # Dynamic post page
│
├── root.tsx               # Layout + Navigation + Outlet

Edge Cases:
Edge Case 1: Invalid Post ID
URL: /post/999
Expected: "Post not found"
Edge Case 2: Non-numeric ID
URL: /post/abc
Expected: Graceful fallback or "Post not found"
Edge Case 3: Direct URL Access
Open /post/1 directly in browser
Expected: Page loads correctly without navigation



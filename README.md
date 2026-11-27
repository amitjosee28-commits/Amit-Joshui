# Amit Joshi — Personal Portfolio & Career Toolkit

Personal website and student career toolkit hosted for **https://amitjoshi.info.np** (photo platform: **https://pic.amitjoshi.info.np**).

## Features
- **Portfolio & CMS**: Home, About, Filterable Projects Gallery, Education & Experience Timeline, Blog & Reader, Contact Inquiry Form, and Firebase-protected Admin Dashboard (`/admin/`).
- **CV Builder (`/tools/cv-builder/`)**: 8-step interactive CV creator with 4 ATS-friendly templates, live A4 preview, section reordering, local browser draft storage (`localStorage`), and PDF/Print export.
- **Cover Letter Generator (`/tools/cover-letter/`)**: 5 offline ready-made templates plus optional server-side AI-assisted drafting (`/api/cover-letter/generate`).
- **Student Career Hub (`/career/`)**: 7 practical guides on CVs, cover letters, interviews, internships, professional emails, job applications, and early-career growth.
- **Free Online Tools (`/tools/`)**: 8 browser-local utilities (Word Counter, Character Counter, Uppercase/Lowercase Converter, Text Case Converter, QR Code Generator, Image Resizer, Image Compressor, Password Generator).

## Development & Deployment
1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env` and set `GEMINI_API_KEY` if using AI-assisted cover letter drafting locally/on a Node host.
3. Run development server: `npm run dev` (runs Express + Vite on port `3000`).
4. Build production bundle: `npm run build` (outputs static files to `dist/` with `404.html` SPA fallback).
5. Deploy Firestore rules: managed via `firestore.rules`.

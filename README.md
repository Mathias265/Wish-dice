# 🎲 Wish Dice

Roll your wish and let AI predict your 2027, just for fun.

## Features
- Make a wish and pick a category
- Roll a die that sets your verdict
- AI-written predictions, with stored answers as a backup
- Save wishes without an account
- Share your result as an image

## Tech stack
React, TypeScript, Vite, Tailwind CSS, shadcn/ui, React Router, Motion,
Supabase (Postgres, Edge Functions) and Gemini

## Run locally
```bash
npm install
npm run dev
```

Create `.env.local`:
```
VITE_SUPABASE_URL=your-project-url
VITE_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

The app also needs the database tables, functions and the AI Edge Function
set up in Supabase, with `GEMINI_API_KEY` stored as a secret.


# CampusConnect (Netlify + Supabase)

This is a static React single-page app (Vite) that uses Supabase for authentication and database.
Deploy the built `dist/` folder to Netlify. Before deploying, set these Netlify environment variables:
- VITE_SUPABASE_URL
- VITE_SUPABASE_ANON_KEY

## Supabase Setup

1. Create a free project at https://supabase.com.
2. In the SQL editor, run the schema in `supabase_schema.sql` to create tables.
3. In Project Settings -> API, copy the `anon` key and the `URL`.
4. In Netlify, set environment variables `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
5. Deploy the repo to Netlify (connect to GitHub) or drag-and-drop the `dist/` folder.

## Local development

1. Install:
   ```
   npm install
   ```
2. Create a `.env` file with:
   ```
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_anon_key
   ```
3. Run:
   ```
   npm run dev
   ```


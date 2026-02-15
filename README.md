
# 🧪 Liquid Feedback

An AI-powered feedback application with a "Liquid Glass" aesthetic, built with Next.js 14, Tailwind CSS, Supabase, and Gemini AI.

## Features

- **Liquid Glass UI**: Stunning visual effects with blur, transparency, and deep emerald gradients.
- **AI Sentiment Analysis**: Powered by Google Gemini. Automatically analyzes feedback sentiment and suggests professional improvements.
- **Whitelisted Dashboard**: Secure dashboard access restricted to whitelisted emails via Supabase.
- **3D Interactive Cards**: Tilt effects using Framer Motion and 3D background elements with React Three Fiber.
- **Security First**: Zod validation, NextAuth.js authentication, and secure API routes.

## getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment Variables**:
   Copy `.env.local` and fill in your keys:
   - Supabase URL & Service Role Key
   - Google OAuth Credentials
   - Google Gemini API Key
   - NextAuth Secret

3. **Database Setup**:
   Run the SQL commands from `supabase_schema.sql` in your Supabase SQL Editor to create the necessary tables.

4. **Run Development Server**:
   ```bash
   npm run dev
   ```

5. **Deploy**:
   Ready for deployment on Vercel with standard Next.js configuration. Ensure environment variables are set in Vercel project settings.

## Security Note

- The dashboard is protected. Only emails in the `whitelist` table can access it.
- Ensure `SUPABASE_SERVICE_ROLE_KEY` is kept secret and never exposed to the client.

## Technologies

- Next.js 14 (App Router)
- Tailwind CSS
- TypeScript
- NextAuth.js
- Supabase
- Google Gemini AI SDK
- Framer Motion
- React Three Fiber
- Zod

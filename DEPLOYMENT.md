# OncoLink Deployment Guide

## Local Development

### Prerequisites
- Node.js 18+ and pnpm
- Supabase account (free tier available)

### Setup Steps

1. **Clone and Install**
   ```bash
   git clone <repo-url>
   cd oncolink
   pnpm install
   ```

2. **Set Up Supabase**
   - Create a new project on supabase.com
   - Go to Settings → API Keys
   - Copy `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`

3. **Configure Environment**
   ```bash
   # Create .env.local
   NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

4. **Set Up Database**
   - Run the migrations in your Supabase SQL editor (found in `/migrations` folder)
   - Or use the SQL provided in the README

5. **Run Development Server**
   ```bash
   pnpm dev
   ```
   - Open http://localhost:3000
   - Server runs on hot reload

## Deployment to Vercel

### Option 1: Connect GitHub Repository

1. Push code to GitHub
2. Go to vercel.com and sign in
3. Click "Add New" → "Project"
4. Import your GitHub repository
5. Add environment variables in Project Settings
6. Click Deploy

### Option 2: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables when prompted
# Or update in vercel.json
```

### Environment Variables for Production

Add these in Vercel Project Settings → Environment Variables:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Database Setup

The app requires the following Supabase tables. Run this SQL in your Supabase SQL Editor:

```sql
-- Profiles
CREATE TABLE profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id),
  email text NOT NULL,
  full_name text,
  cancer_type text,
  diagnosis_date date,
  bio text,
  created_at timestamp DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- Health Check-ins
CREATE TABLE health_checkins (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  mood_rating integer,
  energy_level integer,
  pain_level integer,
  symptoms text[],
  notes text,
  created_at timestamp DEFAULT now()
);

ALTER TABLE health_checkins ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own check-ins"
  ON health_checkins FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own check-ins"
  ON health_checkins FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Community Profiles
CREATE TABLE community_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  bio text,
  interests text[],
  created_at timestamp DEFAULT now()
);

-- Community Matches
CREATE TABLE community_matches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id),
  matched_user_id uuid NOT NULL REFERENCES profiles(id),
  status text DEFAULT 'pending',
  created_at timestamp DEFAULT now()
);

ALTER TABLE community_matches ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own matches"
  ON community_matches FOR SELECT
  USING (auth.uid() = user_id);

-- Chats
CREATE TABLE chats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title text,
  created_at timestamp DEFAULT now(),
  updated_at timestamp DEFAULT now()
);

ALTER TABLE chats ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own chats"
  ON chats FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own chats"
  ON chats FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Messages
CREATE TABLE messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  chat_id uuid NOT NULL REFERENCES chats(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES profiles(id),
  role text NOT NULL,
  content text NOT NULL,
  created_at timestamp DEFAULT now()
);

ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own messages"
  ON messages FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM chats WHERE chats.id = messages.chat_id AND chats.user_id = auth.uid()
  ));

-- Resources
CREATE TABLE resources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  category text,
  url text,
  type text,
  created_at timestamp DEFAULT now()
);

-- Bookmarks
CREATE TABLE bookmarks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  resource_id uuid NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
  created_at timestamp DEFAULT now()
);

ALTER TABLE bookmarks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own bookmarks"
  ON bookmarks FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own bookmarks"
  ON bookmarks FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own bookmarks"
  ON bookmarks FOR DELETE
  USING (auth.uid() = user_id);
```

## Performance Optimization

- Static generation where possible with `generateStaticParams`
- Image optimization with Next.js Image component
- CSS/JS minification (automatic in production)
- Database query optimization with proper indexing

## Monitoring

### Vercel Analytics
- Real-time logs: `vercel logs`
- Performance metrics in Vercel Dashboard
- Error tracking and alerts

### Supabase Monitoring
- Query performance in Supabase Dashboard
- Database backups (automatic daily)
- Authentication logs

## Security Checklist

- [ ] All API routes use Row Level Security (RLS)
- [ ] User-scoped data queries verified
- [ ] Passwords hashed via Supabase Auth
- [ ] No secrets in environment variables on client
- [ ] CORS policies configured
- [ ] Rate limiting on API endpoints
- [ ] Input validation on all forms
- [ ] HTTPS enforced in production

## Scaling Considerations

- Use Supabase connection pooling for high concurrency
- Implement caching for resources and health data
- Consider Vercel Blob for future image storage
- Enable CDN caching for static assets
- Monitor database query performance

## Support & Resources

- Supabase Docs: https://supabase.com/docs
- Next.js Docs: https://nextjs.org/docs
- Vercel Docs: https://vercel.com/docs
- Email: support@oncolink.app

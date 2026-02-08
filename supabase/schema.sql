-- Enable UUID extension if not enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Profiles Table (Using Supabase Auth)
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  full_name TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Resources Table (Learning Content)
CREATE TABLE public.resources (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  type TEXT CHECK (type IN ('video', 'ppt')) NOT NULL,
  url TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Queries Table (User interaction history)
CREATE TABLE public.queries (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id), -- User who asked
  query_text TEXT NOT NULL,
  response_text TEXT, -- Stores the AI answer
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS Policies
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.queries ENABLE ROW LEVEL SECURITY;

-- Profiles: Users can view/edit their own profile
CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

-- Resources: Public read access
CREATE POLICY "Public read access to resources" ON public.resources FOR SELECT
  USING (true);

-- Queries: Users can insert and select their own queries
-- FOR DEMO ONLY: Allow public insert if using mocked auth (no JWT)
CREATE POLICY "Allow creation of queries" ON public.queries FOR INSERT
  WITH CHECK (true);

-- Enable users to view their own queries (or all for demo)
CREATE POLICY "Users can view own queries" ON public.queries FOR SELECT
  USING (auth.uid() = user_id OR user_id IS NULL);

-- Storage (If using Supabase Storage)
-- Create a bucket named 'learning-content' manually in the dashboard or via API
-- RLS for Storage Objects:
-- CREATE POLICY "Public Access" ON storage.objects FOR SELECT USING ( bucket_id = 'learning-content' );

-- Seed Data (Example)
INSERT INTO public.resources (title, type, url, description) VALUES
('Presentation on RAG', 'ppt', 'https://example.com/rag-presentation.pptx', 'PowerPoint Presentation explaining Retrieval-Augmented Generation'),
('What is RAG? Retrieval-Augmented Generation', 'video', 'https://www.youtube.com/watch?v=T-D1OfcDW1M', 'YouTube Video explaining the basics of RAG');

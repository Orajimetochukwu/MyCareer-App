-- ============================================================
-- MyCareer — COMBINED RESET + CREATE SCHEMA
-- Run this ONE script in Supabase SQL Editor
-- ============================================================


-- ============ PART 1: CLEAN RESET ============

-- Drop storage policies
DO $$ 
DECLARE pol RECORD;
BEGIN
  FOR pol IN 
    SELECT policyname FROM pg_policies 
    WHERE schemaname = 'storage' AND tablename = 'objects'
    AND policyname IN ('users_upload_own_files', 'users_read_accessible_files', 'users_download_accessible_files')
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON storage.objects', pol.policyname);
  END LOOP;
END $$;

-- Drop all public schema policies
DO $$ 
DECLARE pol RECORD;
BEGIN
  FOR pol IN 
    SELECT policyname, tablename FROM pg_policies WHERE schemaname = 'public'
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I', pol.policyname, pol.tablename);
  END LOOP;
END $$;

-- Drop tables in dependency order
DROP TABLE IF EXISTS resume_templates CASCADE;
DROP TABLE IF EXISTS annotations CASCADE;
DROP TABLE IF EXISTS notifications CASCADE;
DROP TABLE IF EXISTS feedback CASCADE;
DROP TABLE IF EXISTS resume_versions CASCADE;
DROP TABLE IF EXISTS resumes CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- Drop types
DROP TYPE IF EXISTS resume_status CASCADE;
DROP TYPE IF EXISTS user_role CASCADE;

-- Drop trigger function
DROP FUNCTION IF EXISTS update_updated_at_column CASCADE;


-- ============ PART 2: CREATE EVERYTHING ============

-- Types
CREATE TYPE user_role AS ENUM ('student', 'staff', 'admin');
CREATE TYPE resume_status AS ENUM ('draft', 'submitted', 'changes_required', 'approved');

-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  role user_role NOT NULL DEFAULT 'student',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Resumes table
CREATE TABLE resumes (
  resume_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  assigned_staff_id UUID REFERENCES users(id) ON DELETE SET NULL,
  title TEXT NOT NULL DEFAULT 'Untitled Resume',
  status resume_status NOT NULL DEFAULT 'draft',
  current_version_id UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_resumes_student_id ON resumes(student_id);
CREATE INDEX idx_resumes_assigned_staff_id ON resumes(assigned_staff_id);
CREATE INDEX idx_resumes_status ON resumes(status);

-- Resume versions table
CREATE TABLE resume_versions (
  version_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  resume_id UUID NOT NULL REFERENCES resumes(resume_id) ON DELETE CASCADE,
  file_path TEXT NOT NULL,
  original_filename TEXT NOT NULL,
  file_size_bytes BIGINT,
  version_number INT NOT NULL DEFAULT 1,
  submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_resume_versions_resume_id ON resume_versions(resume_id);

-- FK: resumes.current_version_id → resume_versions
ALTER TABLE resumes 
  ADD CONSTRAINT fk_current_version 
  FOREIGN KEY (current_version_id) 
  REFERENCES resume_versions(version_id) 
  ON DELETE SET NULL;

-- Feedback table
CREATE TABLE feedback (
  feedback_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  resume_id UUID NOT NULL REFERENCES resumes(resume_id) ON DELETE CASCADE,
  version_id UUID REFERENCES resume_versions(version_id) ON DELETE SET NULL,
  staff_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_feedback_resume_id ON feedback(resume_id);
CREATE INDEX idx_feedback_staff_id ON feedback(staff_id);

-- Auto-update updated_at trigger
CREATE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_resumes_updated_at
    BEFORE UPDATE ON resumes
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Notifications table
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('status_change', 'new_assignment', 'new_feedback', 'submission')),
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  resume_id UUID REFERENCES resumes(resume_id) ON DELETE SET NULL,
  is_read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_unread ON notifications(user_id, is_read) WHERE is_read = false;

-- Annotations table
CREATE TABLE annotations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  resume_id UUID NOT NULL REFERENCES resumes(resume_id) ON DELETE CASCADE,
  version_id UUID REFERENCES resume_versions(version_id) ON DELETE SET NULL,
  staff_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  page_number INT NOT NULL DEFAULT 1,
  x_position FLOAT NOT NULL DEFAULT 0,
  y_position FLOAT NOT NULL DEFAULT 0,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_annotations_resume_id ON annotations(resume_id);
CREATE INDEX idx_annotations_staff_id ON annotations(staff_id);

-- Resume templates table
CREATE TABLE resume_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT DEFAULT '',
  file_path TEXT NOT NULL,
  original_filename TEXT NOT NULL,
  file_size_bytes BIGINT,
  uploaded_by UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- ============ PART 3: ROW-LEVEL SECURITY ============

ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE resumes ENABLE ROW LEVEL SECURITY;
ALTER TABLE resume_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE annotations ENABLE ROW LEVEL SECURITY;
ALTER TABLE resume_templates ENABLE ROW LEVEL SECURITY;

-- Helper: check current user's role without triggering RLS on users table
CREATE OR REPLACE FUNCTION auth_user_role()
RETURNS user_role
LANGUAGE sql
SECURITY DEFINER
STABLE
AS $$
  SELECT role FROM public.users WHERE id = auth.uid();
$$;

-- Users policies
CREATE POLICY "users_read_own" ON users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "staff_admin_read_all_users" ON users FOR SELECT USING (
  auth_user_role() IN ('staff', 'admin')
);
CREATE POLICY "users_update_own" ON users FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "users_insert_own" ON users FOR INSERT WITH CHECK (auth.uid() = id);

-- Resumes policies
CREATE POLICY "students_read_own_resumes" ON resumes FOR SELECT USING (auth.uid() = student_id);
CREATE POLICY "staff_read_assigned_resumes" ON resumes FOR SELECT USING (auth.uid() = assigned_staff_id);
CREATE POLICY "admin_read_all_resumes" ON resumes FOR SELECT USING (
  EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "students_create_resumes" ON resumes FOR INSERT WITH CHECK (auth.uid() = student_id);
CREATE POLICY "students_update_own_drafts" ON resumes FOR UPDATE USING (auth.uid() = student_id);
CREATE POLICY "staff_update_assigned_resumes" ON resumes FOR UPDATE USING (auth.uid() = assigned_staff_id);
CREATE POLICY "admin_update_all_resumes" ON resumes FOR UPDATE USING (
  EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
);

-- Resume versions policies
CREATE POLICY "versions_readable_by_resume_access" ON resume_versions FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM resumes 
    WHERE resumes.resume_id = resume_versions.resume_id 
    AND (
      resumes.student_id = auth.uid() 
      OR resumes.assigned_staff_id = auth.uid()
      OR EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
    )
  )
);
CREATE POLICY "students_insert_versions" ON resume_versions FOR INSERT WITH CHECK (
  EXISTS (
    SELECT 1 FROM resumes 
    WHERE resumes.resume_id = resume_versions.resume_id 
    AND resumes.student_id = auth.uid()
  )
);

-- Feedback policies
CREATE POLICY "students_read_own_feedback" ON feedback FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM resumes 
    WHERE resumes.resume_id = feedback.resume_id 
    AND resumes.student_id = auth.uid()
  )
);
CREATE POLICY "staff_read_assigned_feedback" ON feedback FOR SELECT USING (
  feedback.staff_id = auth.uid()
  OR EXISTS (
    SELECT 1 FROM resumes 
    WHERE resumes.resume_id = feedback.resume_id 
    AND resumes.assigned_staff_id = auth.uid()
  )
);
CREATE POLICY "admin_read_all_feedback" ON feedback FOR SELECT USING (
  EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "staff_create_feedback" ON feedback FOR INSERT WITH CHECK (
  feedback.staff_id = auth.uid()
  AND EXISTS (
    SELECT 1 FROM resumes 
    WHERE resumes.resume_id = feedback.resume_id 
    AND resumes.assigned_staff_id = auth.uid()
  )
);
CREATE POLICY "admin_create_feedback" ON feedback FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
);

-- Notifications policies
CREATE POLICY "users_read_own_notifications" ON notifications FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "users_update_own_notifications" ON notifications FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "system_create_notifications" ON notifications FOR INSERT WITH CHECK (true);

-- Annotations policies
CREATE POLICY "staff_admin_read_annotations" ON annotations FOR SELECT USING (
  EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('staff', 'admin'))
  OR EXISTS (SELECT 1 FROM resumes WHERE resume_id = annotations.resume_id AND student_id = auth.uid())
);
CREATE POLICY "staff_admin_create_annotations" ON annotations FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('staff', 'admin'))
);
CREATE POLICY "staff_delete_own_annotations" ON annotations FOR DELETE USING (
  staff_id = auth.uid()
  OR EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
);

-- Templates policies
CREATE POLICY "all_users_read_templates" ON resume_templates FOR SELECT USING (auth.uid() IS NOT NULL);
CREATE POLICY "admin_create_templates" ON resume_templates FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "admin_delete_templates" ON resume_templates FOR DELETE USING (
  EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
);


-- ============ PART 4: STORAGE BUCKET ============

INSERT INTO storage.buckets (id, name, public) 
VALUES ('resume-files', 'resume-files', false)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "users_upload_own_files" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'resume-files' 
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "users_read_accessible_files" ON storage.objects
  FOR SELECT USING (
    bucket_id = 'resume-files'
    AND auth.uid() IS NOT NULL
  );

CREATE POLICY "users_download_accessible_files" ON storage.objects
  FOR UPDATE USING (
    bucket_id = 'resume-files'
    AND auth.uid() IS NOT NULL
  );

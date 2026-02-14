/*
  # Fix RLS Infinite Recursion on Profiles Table

  ## Problem
  The "Admins can view all profiles" policy causes infinite recursion because it queries
  the profiles table to check if the user is an admin, while being applied to the profiles
  table itself.

  ## Solution
  Remove the recursive admin policy and rely on service role for admin operations.
  Frontend will use service role key through edge functions for admin operations.

  ## Changes
  1. Drop the recursive admin policy on profiles table
  2. Keep basic user policies intact
*/

-- Drop the problematic recursive admin policy
DROP POLICY IF EXISTS "Admins can view all profiles" ON profiles;

-- Recreate it without recursion by using a simpler approach
-- Admins will access profiles through service role in edge functions
-- Or we can use a function that doesn't trigger RLS

-- Create a function to check if user is admin (bypasses RLS)
CREATE OR REPLACE FUNCTION is_admin(user_id uuid)
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles
    WHERE id = user_id
    AND role = 'admin'
  );
$$;

-- Now recreate the admin policy using the function
CREATE POLICY "Admins can view all profiles"
  ON profiles FOR SELECT
  TO authenticated
  USING (is_admin(auth.uid()));

CREATE POLICY "Admins can update all profiles"
  ON profiles FOR UPDATE
  TO authenticated
  USING (is_admin(auth.uid()))
  WITH CHECK (is_admin(auth.uid()));

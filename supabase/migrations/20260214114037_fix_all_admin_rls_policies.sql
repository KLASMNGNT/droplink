/*
  # Fix All Admin RLS Policies to Use Helper Function

  ## Problem
  Multiple tables have admin policies that query profiles table directly,
  potentially causing recursion issues.

  ## Solution
  Update all admin policies to use the is_admin() helper function instead
  of directly querying the profiles table.

  ## Changes
  1. Update admin policies on drops table
  2. Update admin policies on orders table
  3. Update admin policies on entitlements table
  4. Update admin policies on payout_batches table
  5. Update admin policies on payouts table
  6. Update admin policies on audit_logs table
*/

-- DROPS TABLE
DROP POLICY IF EXISTS "Admins can view all drops" ON drops;
DROP POLICY IF EXISTS "Admins can update all drops" ON drops;

CREATE POLICY "Admins can view all drops"
  ON drops FOR SELECT
  TO authenticated
  USING (is_admin(auth.uid()));

CREATE POLICY "Admins can update all drops"
  ON drops FOR UPDATE
  TO authenticated
  USING (is_admin(auth.uid()))
  WITH CHECK (is_admin(auth.uid()));

-- ORDERS TABLE
DROP POLICY IF EXISTS "Admins can view all orders" ON orders;
DROP POLICY IF EXISTS "Admins can update orders" ON orders;

CREATE POLICY "Admins can view all orders"
  ON orders FOR SELECT
  TO authenticated
  USING (is_admin(auth.uid()));

CREATE POLICY "Admins can update orders"
  ON orders FOR UPDATE
  TO authenticated
  USING (is_admin(auth.uid()))
  WITH CHECK (is_admin(auth.uid()));

-- ENTITLEMENTS TABLE
DROP POLICY IF EXISTS "Admins can view all entitlements" ON entitlements;

CREATE POLICY "Admins can view all entitlements"
  ON entitlements FOR SELECT
  TO authenticated
  USING (is_admin(auth.uid()));

-- PAYOUT_BATCHES TABLE
DROP POLICY IF EXISTS "Admins can manage payout batches" ON payout_batches;

CREATE POLICY "Admins can manage payout batches"
  ON payout_batches FOR ALL
  TO authenticated
  USING (is_admin(auth.uid()))
  WITH CHECK (is_admin(auth.uid()));

-- PAYOUTS TABLE
DROP POLICY IF EXISTS "Admins can manage all payouts" ON payouts;

CREATE POLICY "Admins can manage all payouts"
  ON payouts FOR ALL
  TO authenticated
  USING (is_admin(auth.uid()))
  WITH CHECK (is_admin(auth.uid()));

-- AUDIT_LOGS TABLE
DROP POLICY IF EXISTS "Admins can view audit logs" ON audit_logs;
DROP POLICY IF EXISTS "Admins can insert audit logs" ON audit_logs;

CREATE POLICY "Admins can view audit logs"
  ON audit_logs FOR SELECT
  TO authenticated
  USING (is_admin(auth.uid()));

CREATE POLICY "Admins can insert audit logs"
  ON audit_logs FOR INSERT
  TO authenticated
  WITH CHECK (
    admin_id = auth.uid() AND is_admin(auth.uid())
  );

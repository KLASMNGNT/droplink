/*
  # Media Paywall Platform Database Schema

  ## Overview
  Complete database schema for a paywalled media link platform where creators upload files,
  set prices, and share links. Buyers pay to unlock and download content.

  ## Tables

  ### 1. profiles
  Extended user profile data linked to Supabase auth.users
  - `id` (uuid, FK to auth.users) - User ID
  - `role` (text) - User role: 'creator' or 'admin'
  - `display_name` (text) - Public display name
  - `stripe_account_id` (text) - Stripe Connect account for payouts
  - `payout_balance` (decimal) - Current balance available for payout
  - `payout_threshold` (decimal) - Minimum threshold for payout (default 50 EUR)
  - `created_at` (timestamptz) - Account creation timestamp

  ### 2. drops
  Represents a collection of files with a single price and shareable link
  - `id` (uuid) - Primary key
  - `creator_id` (uuid, FK) - Creator who owns this drop
  - `token` (text, unique) - Unguessable token for public link (/l/{token})
  - `title` (text) - Drop title
  - `description` (text) - Drop description
  - `price` (decimal) - Price in smallest currency unit (cents)
  - `currency` (text) - ISO currency code (EUR, USD, etc.)
  - `expires_at` (timestamptz) - Auto-expiry timestamp (default 4h from creation)
  - `is_active` (boolean) - Whether drop is active or disabled by creator/admin
  - `view_count` (integer) - Number of times link was viewed
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 3. files
  Individual files within a drop
  - `id` (uuid) - Primary key
  - `drop_id` (uuid, FK) - Parent drop
  - `storage_path` (text) - Path to original file in Supabase Storage
  - `preview_path` (text) - Path to preview/thumbnail
  - `filename` (text) - Original filename
  - `file_size` (bigint) - File size in bytes
  - `mime_type` (text) - MIME type
  - `display_order` (integer) - Sort order for display
  - `created_at` (timestamptz)

  ### 4. orders
  Payment transactions
  - `id` (uuid) - Primary key
  - `drop_id` (uuid, FK)
  - `buyer_email` (text) - Buyer's email (partially masked in UI)
  - `stripe_checkout_session_id` (text, unique) - Stripe session ID
  - `stripe_payment_intent_id` (text) - Stripe payment intent ID
  - `status` (text) - Order status: created, pending, paid, refunded, chargeback, failed
  - `gross_amount` (decimal) - Total amount paid by buyer (price + buyer fee)
  - `buyer_fee` (decimal) - 12.5% transaction fee
  - `seller_fee` (decimal) - 10% platform fee
  - `seller_net` (decimal) - Amount credited to seller (gross - buyer_fee - seller_fee)
  - `currency` (text) - ISO currency code
  - `created_at` (timestamptz)
  - `paid_at` (timestamptz)
  - `refunded_at` (timestamptz)

  ### 5. entitlements
  Grants download access after successful payment
  - `id` (uuid) - Primary key
  - `order_id` (uuid, FK)
  - `drop_id` (uuid, FK)
  - `buyer_email` (text) - Buyer email for access validation
  - `expires_at` (timestamptz) - Access expiry (24h after purchase)
  - `download_count` (integer) - Number of downloads
  - `last_downloaded_at` (timestamptz)
  - `created_at` (timestamptz)

  ### 6. payout_batches
  Scheduled payout runs (1st and 15th of each month)
  - `id` (uuid) - Primary key
  - `period_start` (timestamptz) - Start of payout period
  - `period_end` (timestamptz) - End of payout period
  - `status` (text) - pending, processing, completed, failed
  - `total_amount` (decimal) - Total payout amount in batch
  - `payout_count` (integer) - Number of individual payouts
  - `created_at` (timestamptz)
  - `processed_at` (timestamptz)

  ### 7. payouts
  Individual payouts to creators
  - `id` (uuid) - Primary key
  - `batch_id` (uuid, FK, nullable) - Associated batch (null for manual payouts)
  - `creator_id` (uuid, FK)
  - `amount` (decimal) - Payout amount
  - `currency` (text) - ISO currency code
  - `status` (text) - pending, paid, failed
  - `stripe_transfer_id` (text) - Stripe transfer ID
  - `notes` (text) - Admin notes
  - `created_at` (timestamptz)
  - `paid_at` (timestamptz)

  ### 8. audit_logs
  Admin action logging for compliance
  - `id` (uuid) - Primary key
  - `admin_id` (uuid, FK) - Admin who performed action
  - `action` (text) - Action type (disable_drop, refund_order, etc.)
  - `resource_type` (text) - Type of resource affected
  - `resource_id` (uuid) - ID of affected resource
  - `details` (jsonb) - Additional action details
  - `created_at` (timestamptz)

  ## Security
  - RLS enabled on all tables
  - Creators can only access their own data
  - Admins have full access
  - Public access restricted to specific read operations
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role text NOT NULL DEFAULT 'creator' CHECK (role IN ('creator', 'admin')),
  display_name text,
  stripe_account_id text,
  payout_balance decimal(10, 2) NOT NULL DEFAULT 0.00,
  payout_threshold decimal(10, 2) NOT NULL DEFAULT 50.00,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Admins can view all profiles"
  ON profiles FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

-- Create drops table
CREATE TABLE IF NOT EXISTS drops (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  token text UNIQUE NOT NULL,
  title text NOT NULL,
  description text,
  price decimal(10, 2) NOT NULL CHECK (price >= 0),
  currency text NOT NULL DEFAULT 'EUR',
  expires_at timestamptz NOT NULL DEFAULT (now() + interval '4 hours'),
  is_active boolean NOT NULL DEFAULT true,
  view_count integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX idx_drops_token ON drops(token);
CREATE INDEX idx_drops_creator_id ON drops(creator_id);
CREATE INDEX idx_drops_expires_at ON drops(expires_at);

ALTER TABLE drops ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view active non-expired drops by token"
  ON drops FOR SELECT
  USING (is_active = true AND expires_at > now());

CREATE POLICY "Creators can view own drops"
  ON drops FOR SELECT
  TO authenticated
  USING (creator_id = auth.uid());

CREATE POLICY "Creators can insert own drops"
  ON drops FOR INSERT
  TO authenticated
  WITH CHECK (creator_id = auth.uid());

CREATE POLICY "Creators can update own drops"
  ON drops FOR UPDATE
  TO authenticated
  USING (creator_id = auth.uid())
  WITH CHECK (creator_id = auth.uid());

CREATE POLICY "Admins can view all drops"
  ON drops FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

CREATE POLICY "Admins can update all drops"
  ON drops FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

-- Create files table
CREATE TABLE IF NOT EXISTS files (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  drop_id uuid NOT NULL REFERENCES drops(id) ON DELETE CASCADE,
  storage_path text NOT NULL,
  preview_path text,
  filename text NOT NULL,
  file_size bigint NOT NULL,
  mime_type text NOT NULL,
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX idx_files_drop_id ON files(drop_id);

ALTER TABLE files ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view files for active drops"
  ON files FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM drops
      WHERE drops.id = files.drop_id
      AND drops.is_active = true
      AND drops.expires_at > now()
    )
  );

CREATE POLICY "Creators can view own drop files"
  ON files FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM drops
      WHERE drops.id = files.drop_id
      AND drops.creator_id = auth.uid()
    )
  );

CREATE POLICY "Creators can insert files to own drops"
  ON files FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM drops
      WHERE drops.id = files.drop_id
      AND drops.creator_id = auth.uid()
    )
  );

CREATE POLICY "Creators can delete own drop files"
  ON files FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM drops
      WHERE drops.id = files.drop_id
      AND drops.creator_id = auth.uid()
    )
  );

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  drop_id uuid NOT NULL REFERENCES drops(id) ON DELETE CASCADE,
  buyer_email text NOT NULL,
  stripe_checkout_session_id text UNIQUE,
  stripe_payment_intent_id text,
  status text NOT NULL DEFAULT 'created' CHECK (status IN ('created', 'pending', 'paid', 'refunded', 'chargeback', 'failed')),
  gross_amount decimal(10, 2) NOT NULL,
  buyer_fee decimal(10, 2) NOT NULL,
  seller_fee decimal(10, 2) NOT NULL,
  seller_net decimal(10, 2) NOT NULL,
  currency text NOT NULL DEFAULT 'EUR',
  created_at timestamptz DEFAULT now(),
  paid_at timestamptz,
  refunded_at timestamptz
);

CREATE INDEX idx_orders_drop_id ON orders(drop_id);
CREATE INDEX idx_orders_buyer_email ON orders(buyer_email);
CREATE INDEX idx_orders_stripe_session ON orders(stripe_checkout_session_id);
CREATE INDEX idx_orders_status ON orders(status);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Creators can view orders for own drops"
  ON orders FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM drops
      WHERE drops.id = orders.drop_id
      AND drops.creator_id = auth.uid()
    )
  );

CREATE POLICY "Admins can view all orders"
  ON orders FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

CREATE POLICY "Admins can update orders"
  ON orders FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

-- Create entitlements table
CREATE TABLE IF NOT EXISTS entitlements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  drop_id uuid NOT NULL REFERENCES drops(id) ON DELETE CASCADE,
  buyer_email text NOT NULL,
  expires_at timestamptz NOT NULL DEFAULT (now() + interval '24 hours'),
  download_count integer NOT NULL DEFAULT 0,
  last_downloaded_at timestamptz,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX idx_entitlements_order_id ON entitlements(order_id);
CREATE INDEX idx_entitlements_drop_id ON entitlements(drop_id);
CREATE INDEX idx_entitlements_buyer_email ON entitlements(buyer_email);

ALTER TABLE entitlements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Creators can view entitlements for own drops"
  ON entitlements FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM drops
      WHERE drops.id = entitlements.drop_id
      AND drops.creator_id = auth.uid()
    )
  );

CREATE POLICY "Admins can view all entitlements"
  ON entitlements FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

-- Create payout_batches table
CREATE TABLE IF NOT EXISTS payout_batches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  period_start timestamptz NOT NULL,
  period_end timestamptz NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'failed')),
  total_amount decimal(10, 2) NOT NULL DEFAULT 0.00,
  payout_count integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  processed_at timestamptz
);

CREATE INDEX idx_payout_batches_status ON payout_batches(status);

ALTER TABLE payout_batches ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can manage payout batches"
  ON payout_batches FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

-- Create payouts table
CREATE TABLE IF NOT EXISTS payouts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  batch_id uuid REFERENCES payout_batches(id) ON DELETE SET NULL,
  creator_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  amount decimal(10, 2) NOT NULL,
  currency text NOT NULL DEFAULT 'EUR',
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'failed')),
  stripe_transfer_id text,
  notes text,
  created_at timestamptz DEFAULT now(),
  paid_at timestamptz
);

CREATE INDEX idx_payouts_batch_id ON payouts(batch_id);
CREATE INDEX idx_payouts_creator_id ON payouts(creator_id);
CREATE INDEX idx_payouts_status ON payouts(status);

ALTER TABLE payouts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Creators can view own payouts"
  ON payouts FOR SELECT
  TO authenticated
  USING (creator_id = auth.uid());

CREATE POLICY "Admins can manage all payouts"
  ON payouts FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

-- Create audit_logs table
CREATE TABLE IF NOT EXISTS audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  action text NOT NULL,
  resource_type text NOT NULL,
  resource_id uuid,
  details jsonb,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX idx_audit_logs_admin_id ON audit_logs(admin_id);
CREATE INDEX idx_audit_logs_resource ON audit_logs(resource_type, resource_id);

ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view audit logs"
  ON audit_logs FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

CREATE POLICY "Admins can insert audit logs"
  ON audit_logs FOR INSERT
  TO authenticated
  WITH CHECK (
    admin_id = auth.uid() AND
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

-- Function to automatically create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name)
  VALUES (new.id, new.email);
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile on signup
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to update drop updated_at timestamp
CREATE OR REPLACE FUNCTION update_drop_timestamp()
RETURNS trigger AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_drops_updated_at ON drops;
CREATE TRIGGER update_drops_updated_at
  BEFORE UPDATE ON drops
  FOR EACH ROW EXECUTE FUNCTION update_drop_timestamp();
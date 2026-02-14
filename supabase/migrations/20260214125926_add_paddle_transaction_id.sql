/*
  # Add Paddle Transaction ID to Orders

  1. Changes
    - Add `paddle_transaction_id` column to `orders` table for tracking Paddle transactions
    - Add index on `paddle_transaction_id` for faster lookups
    - Keep `stripe_payment_intent_id` for backwards compatibility with existing orders

  2. Details
    - Column is nullable to support both Paddle and legacy Stripe orders
    - Index improves webhook processing performance
    - No data loss - all existing orders remain intact
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'orders' AND column_name = 'paddle_transaction_id'
  ) THEN
    ALTER TABLE orders ADD COLUMN paddle_transaction_id TEXT;
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_orders_paddle_transaction_id ON orders(paddle_transaction_id);

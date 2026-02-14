export type UserRole = 'creator' | 'admin';

export type OrderStatus = 'created' | 'pending' | 'paid' | 'refunded' | 'chargeback' | 'failed';

export type PayoutStatus = 'pending' | 'paid' | 'failed';

export type BatchStatus = 'pending' | 'processing' | 'completed' | 'failed';

export interface Profile {
  id: string;
  role: UserRole;
  display_name: string | null;
  stripe_account_id: string | null;
  payout_balance: number;
  payout_threshold: number;
  created_at: string;
}

export interface Drop {
  id: string;
  creator_id: string;
  token: string;
  title: string;
  description: string | null;
  price: number;
  currency: string;
  expires_at: string;
  is_active: boolean;
  view_count: number;
  created_at: string;
  updated_at: string;
}

export interface File {
  id: string;
  drop_id: string;
  storage_path: string;
  preview_path: string | null;
  filename: string;
  file_size: number;
  mime_type: string;
  display_order: number;
  created_at: string;
}

export interface Order {
  id: string;
  drop_id: string;
  buyer_email: string;
  stripe_checkout_session_id: string | null;
  stripe_payment_intent_id: string | null;
  status: OrderStatus;
  gross_amount: number;
  buyer_fee: number;
  seller_fee: number;
  seller_net: number;
  currency: string;
  created_at: string;
  paid_at: string | null;
  refunded_at: string | null;
}

export interface Entitlement {
  id: string;
  order_id: string;
  drop_id: string;
  buyer_email: string;
  expires_at: string;
  download_count: number;
  last_downloaded_at: string | null;
  created_at: string;
}

export interface PayoutBatch {
  id: string;
  period_start: string;
  period_end: string;
  status: BatchStatus;
  total_amount: number;
  payout_count: number;
  created_at: string;
  processed_at: string | null;
}

export interface Payout {
  id: string;
  batch_id: string | null;
  creator_id: string;
  amount: number;
  currency: string;
  status: PayoutStatus;
  stripe_transfer_id: string | null;
  notes: string | null;
  created_at: string;
  paid_at: string | null;
}

export interface AuditLog {
  id: string;
  admin_id: string;
  action: string;
  resource_type: string;
  resource_id: string | null;
  details: Record<string, any> | null;
  created_at: string;
}

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: Omit<Profile, 'created_at'>;
        Update: Partial<Omit<Profile, 'id' | 'created_at'>>;
      };
      drops: {
        Row: Drop;
        Insert: Omit<Drop, 'id' | 'created_at' | 'updated_at' | 'view_count'>;
        Update: Partial<Omit<Drop, 'id' | 'creator_id' | 'token' | 'created_at'>>;
      };
      files: {
        Row: File;
        Insert: Omit<File, 'id' | 'created_at'>;
        Update: Partial<Omit<File, 'id' | 'drop_id' | 'created_at'>>;
      };
      orders: {
        Row: Order;
        Insert: Omit<Order, 'id' | 'created_at' | 'paid_at' | 'refunded_at'>;
        Update: Partial<Omit<Order, 'id' | 'drop_id' | 'created_at'>>;
      };
      entitlements: {
        Row: Entitlement;
        Insert: Omit<Entitlement, 'id' | 'created_at' | 'download_count' | 'last_downloaded_at'>;
        Update: Partial<Omit<Entitlement, 'id' | 'order_id' | 'drop_id' | 'created_at'>>;
      };
      payout_batches: {
        Row: PayoutBatch;
        Insert: Omit<PayoutBatch, 'id' | 'created_at' | 'processed_at' | 'total_amount' | 'payout_count'>;
        Update: Partial<Omit<PayoutBatch, 'id' | 'created_at'>>;
      };
      payouts: {
        Row: Payout;
        Insert: Omit<Payout, 'id' | 'created_at' | 'paid_at'>;
        Update: Partial<Omit<Payout, 'id' | 'creator_id' | 'created_at'>>;
      };
      audit_logs: {
        Row: AuditLog;
        Insert: Omit<AuditLog, 'id' | 'created_at'>;
        Update: never;
      };
    };
  };
}

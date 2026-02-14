# DropLink - Digital Content Distribution Platform

DropLink is a modern platform that enables creators to sell digital content through secure, time-limited download links. Built with React, TypeScript, Supabase, and Paddle.

## Features

- **Instant Setup**: Create drops in minutes with drag-and-drop file uploads
- **Secure Payment Processing**: Powered by Paddle with automatic tax handling
- **Time-Limited Access**: Control how long your content is available
- **Real-time Analytics**: Track views, sales, and revenue
- **Seller Dashboard**: Manage drops, orders, and payouts
- **Admin Panel**: Comprehensive admin tools for platform management
- **Legal Pages**: Complete Terms of Service, Privacy Policy, and Refund Policy

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite, TailwindCSS
- **Backend**: Supabase (PostgreSQL, Auth, Storage, Edge Functions)
- **Payments**: Paddle (Merchant of Record)
- **Deployment**: Vercel
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A Supabase account
- A Paddle account (for payment processing)
- A Vercel account (for deployment)

### Local Development Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd droplink
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   - Create a new Supabase project at [https://supabase.com](https://supabase.com)
   - The database migrations will run automatically
   - Get your project URL and anon key from Settings → API

4. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```

   Edit `.env` and fill in your values:
   ```env
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   VITE_PADDLE_CLIENT_TOKEN=test_xxxxxxxxxxxxx
   VITE_PADDLE_ENVIRONMENT=sandbox
   VITE_PADDLE_PRICE_ID=pri_xxxxxxxxxxxxx
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173`

6. **Set up Paddle** (for payment processing)

   See [PADDLE_SETUP.md](./PADDLE_SETUP.md) for detailed instructions.

## Deployment to Vercel

### Step 1: Prepare Your Repository

1. Push your code to GitHub, GitLab, or Bitbucket
2. Ensure all changes are committed

### Step 2: Deploy to Vercel

1. Go to [https://vercel.com](https://vercel.com)
2. Click **Add New Project**
3. Import your repository
4. Configure project:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

### Step 3: Add Environment Variables

In Vercel project settings, add these environment variables:

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_PADDLE_CLIENT_TOKEN=test_xxxxxxxxxxxxx
VITE_PADDLE_ENVIRONMENT=sandbox
VITE_PADDLE_PRICE_ID=pri_xxxxxxxxxxxxx
```

### Step 4: Deploy

1. Click **Deploy**
2. Wait for deployment to complete
3. Copy your deployment URL (e.g., `https://droplink.vercel.app`)

### Step 5: Configure Paddle

1. Go to Paddle Dashboard
2. Add your Vercel URL as a domain
3. Add legal page URLs:
   - Terms: `https://your-app.vercel.app/terms`
   - Privacy: `https://your-app.vercel.app/privacy`
   - Refund: `https://your-app.vercel.app/refund`
4. Configure webhook:
   ```
   https://[your-supabase-ref].supabase.co/functions/v1/paddle-webhook
   ```

See [PADDLE_SETUP.md](./PADDLE_SETUP.md) for complete Paddle setup instructions.

## Project Structure

```
droplink/
├── src/
│   ├── components/       # Reusable React components
│   ├── contexts/         # React contexts (Auth, Paddle)
│   ├── lib/             # Utilities and configurations
│   ├── pages/           # Page components
│   │   ├── admin/       # Admin panel pages
│   │   ├── Home.tsx
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── Dashboard.tsx
│   │   ├── PublicDrop.tsx
│   │   ├── Terms.tsx
│   │   ├── Privacy.tsx
│   │   ├── Refund.tsx
│   │   └── Imprint.tsx
│   ├── App.tsx          # Main app component
│   └── main.tsx         # App entry point
├── supabase/
│   ├── functions/       # Edge Functions
│   │   ├── paddle-checkout/
│   │   ├── paddle-webhook/
│   │   └── download/
│   └── migrations/      # Database migrations
├── public/              # Static assets
├── .env.example         # Environment variables template
├── vercel.json          # Vercel deployment config
├── PADDLE_SETUP.md      # Paddle integration guide
└── README.md            # This file
```

## Database Schema

The application uses the following main tables:

- **profiles**: User profiles with role and payout balance
- **drops**: Content drops with pricing and expiry
- **files**: Files associated with drops
- **orders**: Purchase orders with payment tracking
- **entitlements**: Time-limited download access
- **payouts**: Seller payout requests

All tables use Row Level Security (RLS) for data protection.

## Edge Functions

### paddle-checkout
Creates pending orders and generates download tokens.

**Endpoint**: `/functions/v1/paddle-checkout`

### paddle-webhook
Processes Paddle webhook events (payment completion, refunds).

**Endpoint**: `/functions/v1/paddle-webhook`

### download
Generates signed URLs for file downloads with entitlement verification.

**Endpoint**: `/functions/v1/download`

## Features in Detail

### For Sellers

1. **Create Drops**: Upload files, set pricing, and expiration
2. **Track Performance**: Real-time views and sales analytics
3. **Manage Payouts**: Request withdrawals of earnings
4. **Control Access**: Activate/deactivate drops anytime

### For Buyers

1. **Simple Checkout**: Enter email and pay securely via Paddle
2. **Instant Access**: Get download link immediately after payment
3. **24-Hour Window**: Download purchased content within access period
4. **Refund Protection**: 14-day money-back guarantee

### For Admins

1. **User Management**: View and manage all users
2. **Drop Moderation**: Review and moderate content drops
3. **Order Tracking**: Monitor all transactions
4. **Payout Management**: Process seller payout requests

## Legal Pages

All required legal pages are included and ready for production:

- **Terms of Service** (`/terms`): Complete terms with seller and buyer policies
- **Privacy Policy** (`/privacy`): GDPR-compliant privacy policy
- **Refund Policy** (`/refund`): Clear refund terms for digital content
- **Imprint** (`/imprint`): Legal information and contact details

These pages include real company information for KLAS Management LLC.

## Security

- All passwords are hashed with bcrypt
- Row Level Security (RLS) on all database tables
- Secure file storage with Supabase Storage
- Payment processing through Paddle (PCI-DSS compliant)
- HTTPS enforced on all connections
- Environment variables for sensitive data

## Testing

### Run Type Check
```bash
npm run typecheck
```

### Run Linter
```bash
npm run lint
```

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## Troubleshooting

### Build Fails
- Check that all environment variables are set
- Ensure Node.js version is 18+
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`

### Paddle Checkout Doesn't Open
- Verify `VITE_PADDLE_CLIENT_TOKEN` is set correctly
- Check browser console for errors
- Ensure you're using correct environment (sandbox vs production)

### Files Won't Upload
- Check Supabase Storage bucket exists and is configured
- Verify RLS policies allow authenticated users to upload
- Ensure file size is under limit (default 50MB)

### Orders Not Completing
- Check webhook delivery in Paddle Dashboard
- Review Supabase Edge Function logs
- Verify webhook URL is correct

## Contributing

This is a proprietary application for KLAS Management LLC. For issues or questions, contact lucaabushanab@yahoo.de.

## License

Copyright © 2026 KLAS Management LLC. All rights reserved.

## Support

For technical support or questions:

- **Email**: lucaabushanab@yahoo.de
- **Company**: KLAS Management LLC
- **Address**: 1209 MOUNTAIN ROAD PL NE STE N, 87110 Albuquerque, New Mexico, USA

## Acknowledgments

- [React](https://react.dev) - UI framework
- [Vite](https://vitejs.dev) - Build tool
- [Supabase](https://supabase.com) - Backend infrastructure
- [Paddle](https://paddle.com) - Payment processing
- [TailwindCSS](https://tailwindcss.com) - Styling
- [Lucide](https://lucide.dev) - Icons
- [Vercel](https://vercel.com) - Deployment platform

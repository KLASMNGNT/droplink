# Paddle Integration Setup Guide

This guide walks you through setting up Paddle as the payment processor for DropLink.

## Prerequisites

- A deployed DropLink application (see README.md for deployment instructions)
- Your deployed URL (e.g., `https://your-app.vercel.app`)
- Access to your Supabase project dashboard

## Step 1: Create a Paddle Account

1. Go to [https://paddle.com](https://paddle.com)
2. Click "Get Started" and sign up for an account
3. Complete the registration process
4. You'll start in Sandbox mode automatically (perfect for testing)

## Step 2: Configure Paddle Seller Settings

### 2.1 Business Information

1. Log in to [Paddle Dashboard](https://vendors.paddle.com)
2. Go to **Settings** → **Business Information**
3. Fill in your company details:
   - Business Name: KLAS Management LLC
   - Address: 1209 MOUNTAIN ROAD PL NE STE N, 87110 Albuquerque, New Mexico, USA
   - Business Type: LLC
   - Tax Information: Add your tax details

### 2.2 Add Your Website Domain

1. Go to **Settings** → **Website & App Settings**
2. Click **Add Domain**
3. Enter your deployed URL: `https://your-app.vercel.app`
4. Click **Add Domain**

### 2.3 Add Legal Pages (REQUIRED)

Paddle requires these URLs for verification:

1. Go to **Settings** → **Website & App Settings**
2. Under **Legal Pages**, add:
   - **Terms of Service URL**: `https://your-app.vercel.app/terms` ⭐ REQUIRED
   - **Privacy Policy URL**: `https://your-app.vercel.app/privacy` (recommended)
   - **Refund Policy URL**: `https://your-app.vercel.app/refund` (recommended)
3. Click **Save**

**Important**: These pages are already created and live at these URLs. Paddle will verify they exist.

## Step 3: Create a Product

1. Go to **Catalog** → **Products**
2. Click **Create Product**
3. Fill in product details:
   - **Name**: Digital Content Drop
   - **Description**: Access to premium digital content via DropLink
   - **Type**: Digital goods
4. Click **Create Product**

### 3.1 Create a Price

1. In your product, click **Add Price**
2. Configure:
   - **Billing Type**: One-time
   - **Amount**: Leave as "Customer chooses" or set a base amount
   - **Currency**: USD (and add other currencies if needed)
3. Click **Create Price**
4. Copy the **Price ID** (starts with `pri_`) - you'll need this later

## Step 4: Get Your API Credentials

### 4.1 Get Client Token (for Frontend)

1. Go to **Developer Tools** → **Authentication**
2. Under **Client-side tokens**, click **Generate Token**
3. Name it "DropLink Frontend"
4. Copy the token (starts with `live_` or `test_`)
5. Save this for Step 6

### 4.2 Get API Key (for Backend - Optional)

1. In **Developer Tools** → **Authentication**
2. Under **API keys**, click **Generate Key**
3. Name it "DropLink Backend"
4. Select permissions: Read and Write for Transactions
5. Copy and save the key securely

## Step 5: Configure Webhooks

Webhooks notify your backend when payments are completed, refunded, etc.

### 5.1 Add Webhook Endpoint

1. Go to **Developer Tools** → **Webhooks**
2. Click **Add Webhook Endpoint**
3. Enter your webhook URL:
   ```
   https://[your-supabase-project-ref].supabase.co/functions/v1/paddle-webhook
   ```
   Replace `[your-supabase-project-ref]` with your Supabase project reference
4. Select events to receive:
   - ✅ `transaction.completed`
   - ✅ `transaction.updated`
   - ✅ `transaction.refunded`
5. Click **Save**

### 5.2 Important: Webhook Verification

Paddle webhooks are automatically verified by the signature in the request headers. No additional configuration needed!

## Step 6: Configure Environment Variables

### 6.1 Local Development (.env file)

Create a `.env` file in your project root:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key

VITE_PADDLE_CLIENT_TOKEN=test_xxxxxxxxxxxxx
VITE_PADDLE_ENVIRONMENT=sandbox
VITE_PADDLE_PRICE_ID=pri_xxxxxxxxxxxxx
```

### 6.2 Vercel Production Environment

1. Go to your Vercel project dashboard
2. Go to **Settings** → **Environment Variables**
3. Add these variables:
   - `VITE_SUPABASE_URL` → Your Supabase URL
   - `VITE_SUPABASE_ANON_KEY` → Your Supabase anon key
   - `VITE_PADDLE_CLIENT_TOKEN` → Your Paddle client token
   - `VITE_PADDLE_ENVIRONMENT` → `sandbox` (for testing)
   - `VITE_PADDLE_PRICE_ID` → Your Paddle price ID
4. Redeploy your application

## Step 7: Test the Integration (Sandbox Mode)

### 7.1 Create a Test Drop

1. Log in to your DropLink application
2. Create a new drop with a test file
3. Set a price (e.g., $10)
4. Activate the drop

### 7.2 Test Purchase Flow

1. Copy the drop's public link
2. Open in an incognito/private browser window
3. Enter a test email address
4. Click "Unlock Content"
5. The Paddle checkout overlay should appear

### 7.3 Use Paddle Test Cards

In Sandbox mode, use these test card numbers:

- **Successful Payment**: `4242 4242 4242 4242`
- **Declined Payment**: `4000 0000 0000 0002`
- **Requires 3DS**: `4000 0027 6000 3184`

Other details:
- Expiry: Any future date
- CVC: Any 3 digits
- ZIP: Any 5 digits

### 7.4 Verify Webhook Delivery

1. After test purchase, go to Paddle Dashboard
2. Go to **Developer Tools** → **Webhooks**
3. Click on your webhook endpoint
4. Check **Recent deliveries** - you should see `transaction.completed`
5. Status should be 200 (success)

### 7.5 Verify in DropLink

1. Check that the order appears in your DropLink dashboard
2. Status should be "paid"
3. Seller balance should be updated
4. Download link should work

## Step 8: Go Live (Production)

Once testing is complete, switch to production:

### 8.1 Complete Business Verification

1. In Paddle Dashboard, go to **Settings** → **Business Verification**
2. Submit required documents:
   - Business registration documents
   - Tax ID verification
   - Bank account information
3. Wait for approval (usually 1-3 business days)

### 8.2 Update Environment Variables

1. In Paddle Dashboard, generate new **Production** API credentials
2. Update Vercel environment variables:
   - `VITE_PADDLE_CLIENT_TOKEN` → Production client token (starts with `live_`)
   - `VITE_PADDLE_ENVIRONMENT` → `production`
   - `VITE_PADDLE_PRICE_ID` → Production price ID
3. Redeploy your application

### 8.3 Update Webhook URL (if needed)

Ensure your production webhook URL is configured:
```
https://[your-supabase-project-ref].supabase.co/functions/v1/paddle-webhook
```

### 8.4 Test with Real Payment

1. Create a low-value test drop ($1)
2. Complete a real purchase
3. Verify everything works end-to-end
4. Process a test refund to verify refund flow

## Troubleshooting

### Paddle Checkout doesn't open

- Check browser console for errors
- Verify `VITE_PADDLE_CLIENT_TOKEN` is set correctly
- Ensure Paddle SDK loaded (check Network tab)
- Try clearing browser cache

### Webhook not received

- Verify webhook URL is correct
- Check Supabase Edge Function logs
- Ensure CORS is configured correctly
- Test webhook manually from Paddle Dashboard

### Order stays in "pending" status

- Check webhook delivery in Paddle Dashboard
- Review Supabase function logs for errors
- Verify `customData.orderId` is passed correctly
- Check database permissions

### Payment succeeds but download link doesn't work

- Verify entitlements are created in database
- Check download token in orders table
- Ensure download function is deployed
- Check RLS policies on entitlements table

## Support

- **Paddle Support**: [https://paddle.com/support](https://paddle.com/support)
- **Paddle Documentation**: [https://developer.paddle.com](https://developer.paddle.com)
- **DropLink Issues**: Contact lucaabushanab@yahoo.de

## Key Differences: Paddle vs Stripe

| Feature | Paddle | Stripe |
|---------|--------|--------|
| Merchant of Record | Paddle | You |
| Tax Handling | Automatic | Manual |
| Invoicing | Automatic | Manual |
| Compliance | Handled by Paddle | Your responsibility |
| Fees | ~5% + $0.50 | ~2.9% + $0.30 |
| Integration | Simpler | More complex |
| Payout Timing | Weekly/Monthly | Daily (with setup) |

## Additional Resources

- [Paddle Billing API Reference](https://developer.paddle.com/api-reference)
- [Paddle Checkout Documentation](https://developer.paddle.com/concepts/sell/self-serve-checkout)
- [Paddle Webhook Guide](https://developer.paddle.com/webhooks/overview)
- [Paddle Testing Guide](https://developer.paddle.com/concepts/test-mode)

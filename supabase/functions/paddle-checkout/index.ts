import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const { dropId, buyerEmail } = await req.json();

    if (!dropId || !buyerEmail) {
      throw new Error('Missing required fields');
    }

    const { data: drop, error: dropError } = await supabase
      .from('drops')
      .select('*')
      .eq('id', dropId)
      .maybeSingle();

    if (dropError) throw dropError;
    if (!drop) throw new Error('Drop not found');

    const now = new Date();
    const expiresAt = new Date(drop.expires_at);

    if (expiresAt < now) {
      throw new Error('This drop has expired');
    }

    if (!drop.is_active) {
      throw new Error('This drop is not available');
    }

    const buyerFee = drop.price * 0.125;
    const totalAmount = drop.price + buyerFee;
    const platformFee = buyerFee;
    const sellerNet = drop.price;

    function generateToken(length: number = 32): string {
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
      let result = '';
      const randomValues = new Uint8Array(length);
      crypto.getRandomValues(randomValues);
      for (let i = 0; i < length; i++) {
        result += chars[randomValues[i] % chars.length];
      }
      return result;
    }

    const downloadToken = generateToken();

    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        drop_id: dropId,
        buyer_email: buyerEmail,
        amount: totalAmount,
        currency: drop.currency,
        platform_fee: platformFee,
        seller_net: sellerNet,
        status: 'pending',
        download_token: downloadToken,
      })
      .select()
      .single();

    if (orderError) throw orderError;

    return new Response(
      JSON.stringify({
        orderId: order.id,
        downloadToken: downloadToken,
      }),
      {
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      }
    );
  } catch (error: any) {
    console.error('Error creating checkout:', error);
    return new Response(
      JSON.stringify({
        error: error.message || 'Failed to create checkout',
      }),
      {
        status: 400,
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      }
    );
  }
});

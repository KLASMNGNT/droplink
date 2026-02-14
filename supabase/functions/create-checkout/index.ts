import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

interface CheckoutRequest {
  dropId: string;
  buyerEmail: string;
}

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

    const { dropId, buyerEmail }: CheckoutRequest = await req.json();

    const { data: drop, error: dropError } = await supabase
      .from('drops')
      .select('*')
      .eq('id', dropId)
      .single();

    if (dropError || !drop) {
      throw new Error('Drop not found');
    }

    if (!drop.is_active || new Date(drop.expires_at) < new Date()) {
      throw new Error('Drop is not available');
    }

    const buyerFee = drop.price * 0.125;
    const total = drop.price + buyerFee;
    const sellerFee = drop.price * 0.1;
    const sellerNet = drop.price - sellerFee;

    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        drop_id: dropId,
        buyer_email: buyerEmail,
        status: 'created',
        gross_amount: total,
        buyer_fee: buyerFee,
        seller_fee: sellerFee,
        seller_net: sellerNet,
        currency: drop.currency,
      })
      .select()
      .single();

    if (orderError) throw orderError;

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Stripe integration not yet complete. Order created.',
        orderId: order.id,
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

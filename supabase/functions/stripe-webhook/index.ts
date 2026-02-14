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

    const event = await req.json();

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object;
      const orderId = session.metadata?.orderId;

      if (!orderId) {
        throw new Error('Order ID not found in session metadata');
      }

      const { data: order, error: orderError } = await supabase
        .from('orders')
        .update({
          status: 'paid',
          paid_at: new Date().toISOString(),
          stripe_payment_intent_id: session.payment_intent,
        })
        .eq('id', orderId)
        .select()
        .single();

      if (orderError) throw orderError;

      const { error: entitlementError } = await supabase.from('entitlements').insert({
        order_id: orderId,
        drop_id: order.drop_id,
        buyer_email: order.buyer_email,
        expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      });

      if (entitlementError) throw entitlementError;

      const { data: drop } = await supabase
        .from('drops')
        .select('creator_id')
        .eq('id', order.drop_id)
        .single();

      if (drop) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('payout_balance')
          .eq('id', drop.creator_id)
          .single();

        if (profile) {
          await supabase
            .from('profiles')
            .update({
              payout_balance: profile.payout_balance + order.seller_net,
            })
            .eq('id', drop.creator_id);
        }
      }
    }

    if (event.type === 'charge.refunded') {
      const charge = event.data.object;
      const paymentIntentId = charge.payment_intent;

      await supabase
        .from('orders')
        .update({
          status: 'refunded',
          refunded_at: new Date().toISOString(),
        })
        .eq('stripe_payment_intent_id', paymentIntentId);
    }

    if (event.type === 'charge.dispute.created') {
      const dispute = event.data.object;
      const paymentIntentId = dispute.payment_intent;

      await supabase
        .from('orders')
        .update({
          status: 'chargeback',
        })
        .eq('stripe_payment_intent_id', paymentIntentId);
    }

    return new Response(
      JSON.stringify({ received: true }),
      {
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      }
    );
  } catch (error: any) {
    console.error('Webhook error:', error);
    return new Response(
      JSON.stringify({
        error: error.message || 'Webhook processing failed',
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

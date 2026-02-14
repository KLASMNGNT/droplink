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

    console.log('Received Paddle webhook event:', event.event_type);

    if (event.event_type === 'transaction.completed') {
      const transaction = event.data;
      const customData = transaction.custom_data;
      const orderId = customData?.orderId;

      if (!orderId) {
        throw new Error('Order ID not found in transaction custom data');
      }

      const { data: order, error: orderError } = await supabase
        .from('orders')
        .update({
          status: 'paid',
          paid_at: new Date().toISOString(),
          paddle_transaction_id: transaction.id,
        })
        .eq('id', orderId)
        .select()
        .maybeSingle();

      if (orderError) throw orderError;
      if (!order) throw new Error('Order not found');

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
        .maybeSingle();

      if (drop) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('payout_balance')
          .eq('id', drop.creator_id)
          .maybeSingle();

        if (profile) {
          await supabase
            .from('profiles')
            .update({
              payout_balance: profile.payout_balance + order.seller_net,
            })
            .eq('id', drop.creator_id);
        }
      }

      console.log('Transaction completed successfully for order:', orderId);
    }

    if (event.event_type === 'transaction.refunded') {
      const transaction = event.data;
      const customData = transaction.custom_data;
      const orderId = customData?.orderId;

      if (!orderId) {
        console.warn('Order ID not found in refunded transaction');
        return new Response(
          JSON.stringify({ received: true }),
          {
            headers: {
              ...corsHeaders,
              'Content-Type': 'application/json',
            },
          }
        );
      }

      const { data: order } = await supabase
        .from('orders')
        .select('*')
        .eq('id', orderId)
        .maybeSingle();

      if (order) {
        await supabase
          .from('orders')
          .update({
            status: 'refunded',
            refunded_at: new Date().toISOString(),
          })
          .eq('id', orderId);

        const { data: drop } = await supabase
          .from('drops')
          .select('creator_id')
          .eq('id', order.drop_id)
          .maybeSingle();

        if (drop) {
          const { data: profile } = await supabase
            .from('profiles')
            .select('payout_balance')
            .eq('id', drop.creator_id)
            .maybeSingle();

          if (profile) {
            await supabase
              .from('profiles')
              .update({
                payout_balance: Math.max(0, profile.payout_balance - order.seller_net),
              })
              .eq('id', drop.creator_id);
          }
        }

        console.log('Transaction refunded successfully for order:', orderId);
      }
    }

    if (event.event_type === 'transaction.updated') {
      const transaction = event.data;
      const customData = transaction.custom_data;
      const orderId = customData?.orderId;

      if (!orderId) {
        console.warn('Order ID not found in updated transaction');
        return new Response(
          JSON.stringify({ received: true }),
          {
            headers: {
              ...corsHeaders,
              'Content-Type': 'application/json',
            },
          }
        );
      }

      await supabase
        .from('orders')
        .update({
          paddle_transaction_id: transaction.id,
        })
        .eq('id', orderId);

      console.log('Transaction updated for order:', orderId);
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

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

    const url = new URL(req.url);
    const dropId = url.searchParams.get('dropId');
    const buyerEmail = url.searchParams.get('buyerEmail');
    const fileId = url.searchParams.get('fileId');

    if (!dropId || !buyerEmail || !fileId) {
      throw new Error('Missing required parameters');
    }

    const { data: entitlement, error: entitlementError } = await supabase
      .from('entitlements')
      .select('*')
      .eq('drop_id', dropId)
      .eq('buyer_email', buyerEmail)
      .gt('expires_at', new Date().toISOString())
      .maybeSingle();

    if (entitlementError || !entitlement) {
      return new Response(
        JSON.stringify({
          error: 'Not authorized or entitlement expired',
        }),
        {
          status: 403,
          headers: {
            ...corsHeaders,
            'Content-Type': 'application/json',
          },
        }
      );
    }

    const { data: file, error: fileError } = await supabase
      .from('files')
      .select('*')
      .eq('id', fileId)
      .eq('drop_id', dropId)
      .single();

    if (fileError || !file) {
      throw new Error('File not found');
    }

    const { data: signedUrl, error: signedError } = await supabase.storage
      .from('drop-files')
      .createSignedUrl(file.storage_path, 300);

    if (signedError || !signedUrl) {
      throw new Error('Failed to generate download URL');
    }

    await supabase
      .from('entitlements')
      .update({
        download_count: entitlement.download_count + 1,
        last_downloaded_at: new Date().toISOString(),
      })
      .eq('id', entitlement.id);

    return new Response(
      JSON.stringify({
        url: signedUrl.signedUrl,
        filename: file.filename,
      }),
      {
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      }
    );
  } catch (error: any) {
    console.error('Download error:', error);
    return new Response(
      JSON.stringify({
        error: error.message || 'Failed to generate download',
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

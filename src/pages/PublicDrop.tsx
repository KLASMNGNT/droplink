import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { usePaddle } from '../contexts/PaddleContext';
import type { Drop, File as DropFile } from '../lib/types';
import { Lock, Download, Clock, AlertCircle, Loader2, CheckCircle, FileIcon } from 'lucide-react';

export function PublicDrop() {
  const { token } = useParams<{ token: string }>();
  const { paddle, isReady } = usePaddle();
  const [drop, setDrop] = useState<Drop | null>(null);
  const [files, setFiles] = useState<DropFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [processingPayment, setProcessingPayment] = useState(false);

  useEffect(() => {
    if (token) {
      loadDrop();
    }
  }, [token]);

  const loadDrop = async () => {
    try {
      const { data: dropData, error: dropError } = await supabase
        .from('drops')
        .select('*')
        .eq('token', token)
        .maybeSingle();

      if (dropError) throw dropError;
      if (!dropData) {
        setError('Drop not found');
        setLoading(false);
        return;
      }

      const now = new Date();
      const expiresAt = new Date(dropData.expires_at);

      if (expiresAt < now) {
        setError('This drop has expired');
        setDrop(dropData);
        setLoading(false);
        return;
      }

      if (!dropData.is_active) {
        setError('This drop is no longer available');
        setDrop(dropData);
        setLoading(false);
        return;
      }

      await supabase
        .from('drops')
        .update({ view_count: dropData.view_count + 1 })
        .eq('id', dropData.id);

      const { data: filesData, error: filesError } = await supabase
        .from('files')
        .select('*')
        .eq('drop_id', dropData.id)
        .order('display_order');

      if (filesError) throw filesError;

      setDrop(dropData);
      setFiles(filesData || []);
    } catch (err: any) {
      console.error('Error loading drop:', err);
      setError('Failed to load drop');
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price: number, currency: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
    }).format(price);
  };

  const calculateFees = (price: number) => {
    const buyerFee = price * 0.125;
    const total = price + buyerFee;
    return { buyerFee, total };
  };

  const handleCheckout = async () => {
    if (!drop || !buyerEmail || !paddle || !isReady) return;

    setProcessingPayment(true);
    setError('');

    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/paddle-checkout`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({
            dropId: drop.id,
            buyerEmail: buyerEmail,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create checkout');
      }

      const { buyerFee, total } = calculateFees(drop.price);

      paddle.Checkout.open({
        items: [
          {
            priceId: import.meta.env.VITE_PADDLE_PRICE_ID,
            quantity: 1,
          },
        ],
        customData: {
          dropId: drop.id,
          orderId: data.orderId,
        },
        customer: {
          email: buyerEmail,
        },
        settings: {
          displayMode: 'overlay',
          successUrl: `${window.location.origin}/download/${data.downloadToken}`,
        },
      });
    } catch (err: any) {
      console.error('Error creating checkout:', err);
      setError(err.message || 'Failed to create checkout session');
    } finally {
      setProcessingPayment(false);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const getTimeRemaining = (expiresAt: string) => {
    const now = new Date();
    const expires = new Date(expiresAt);
    const diff = expires.getTime() - now.getTime();

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (error && !drop) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Not Found</h1>
          <p className="text-slate-600">{error}</p>
        </div>
      </div>
    );
  }

  if (error && drop) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
          <Clock className="w-16 h-16 text-orange-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-slate-900 mb-2">{drop.title}</h1>
          <p className="text-slate-600 mb-4">{error}</p>
          <div className="p-4 bg-slate-50 rounded-lg">
            <p className="text-sm text-slate-500">This content is no longer available</p>
          </div>
        </div>
      </div>
    );
  }

  if (!drop) return null;

  const { buyerFee, total } = calculateFees(drop.price);

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="p-8 sm:p-12">
            <div className="flex items-start justify-between mb-6">
              <div className="flex-1">
                <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-2">
                  {drop.title}
                </h1>
                {drop.description && (
                  <p className="text-slate-600 text-lg">{drop.description}</p>
                )}
              </div>
              <div className="ml-4 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium whitespace-nowrap">
                <Clock className="w-4 h-4 inline mr-1" />
                {getTimeRemaining(drop.expires_at)}
              </div>
            </div>

            <div className="mb-8">
              <div className="text-5xl font-bold text-slate-900 mb-2">
                {formatPrice(drop.price, drop.currency)}
              </div>
              <p className="text-slate-500">One-time payment • Instant access</p>
            </div>

            <div className="bg-slate-50 rounded-xl p-6 mb-8">
              <h2 className="text-lg font-semibold text-slate-900 mb-4">What's included</h2>
              <div className="space-y-3">
                {files.map((file) => (
                  <div key={file.id} className="flex items-center gap-3 text-slate-700">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                      <FileIcon className="w-5 h-5 text-slate-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{file.filename}</p>
                      <p className="text-sm text-slate-500">{formatFileSize(file.file_size)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-200 pt-8">
              <h2 className="text-lg font-semibold text-slate-900 mb-4">
                Get instant access
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Email address
                  </label>
                  <input
                    type="email"
                    value={buyerEmail}
                    onChange={(e) => setBuyerEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                  <p className="mt-1 text-sm text-slate-500">
                    We'll send your download link here
                  </p>
                </div>

                <div className="bg-slate-50 rounded-lg p-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Content price</span>
                    <span className="font-medium text-slate-900">
                      {formatPrice(drop.price, drop.currency)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Transaction fee (12.5%)</span>
                    <span className="font-medium text-slate-900">
                      {formatPrice(buyerFee, drop.currency)}
                    </span>
                  </div>
                  <div className="border-t border-slate-200 pt-2 flex justify-between">
                    <span className="font-semibold text-slate-900">Total</span>
                    <span className="font-bold text-slate-900 text-lg">
                      {formatPrice(total, drop.currency)}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  disabled={!buyerEmail || processingPayment || !isReady}
                  className="w-full py-4 px-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {processingPayment ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Processing...
                    </>
                  ) : !isReady ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Loading payment...
                    </>
                  ) : (
                    <>
                      <Lock className="w-5 h-5" />
                      Unlock Content
                    </>
                  )}
                </button>

                <div className="flex items-start gap-2 text-sm text-slate-500">
                  <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-green-600" />
                  <p>Secure payment via Paddle • Instant download • Money-back guarantee</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center text-sm text-slate-500">
          <p>Powered by DropLink</p>
        </div>
      </div>
    </div>
  );
}

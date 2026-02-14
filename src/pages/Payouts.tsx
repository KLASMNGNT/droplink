import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { DashboardLayout } from '../components/DashboardLayout';
import type { Payout } from '../lib/types';
import { DollarSign, Calendar, Loader2, TrendingUp } from 'lucide-react';

export function Payouts() {
  const { user, profile } = useAuth();
  const [payouts, setPayouts] = useState<Payout[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadPayouts();
    }
  }, [user]);

  const loadPayouts = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('payouts')
        .select('*')
        .eq('creator_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPayouts(data || []);
    } catch (error) {
      console.error('Error loading payouts:', error);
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

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const totalPaidOut = payouts
    .filter((p) => p.status === 'paid')
    .reduce((sum, p) => sum + p.amount, 0);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Payouts</h1>
          <p className="text-slate-600 mt-1">Track your earnings and payout history</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex items-center gap-3 mb-2">
              <DollarSign className="w-5 h-5 text-slate-400" />
              <span className="text-sm text-slate-600">Current Balance</span>
            </div>
            <p className="text-3xl font-bold text-slate-900">
              {formatPrice(profile?.payout_balance || 0, 'EUR')}
            </p>
            <p className="text-sm text-slate-500 mt-2">
              Minimum: {formatPrice(profile?.payout_threshold || 50, 'EUR')}
            </p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="w-5 h-5 text-slate-400" />
              <span className="text-sm text-slate-600">Total Paid Out</span>
            </div>
            <p className="text-3xl font-bold text-slate-900">
              {formatPrice(totalPaidOut, 'EUR')}
            </p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex items-center gap-3 mb-2">
              <Calendar className="w-5 h-5 text-slate-400" />
              <span className="text-sm text-slate-600">Next Payout</span>
            </div>
            <p className="text-lg font-semibold text-slate-900">
              {new Date().getDate() < 15 ? '15th of this month' : '1st of next month'}
            </p>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="font-semibold text-blue-900 mb-2">Payout Schedule</h3>
          <p className="text-blue-800 text-sm">
            Payouts are processed automatically on the 1st and 15th of each month for balances above{' '}
            {formatPrice(profile?.payout_threshold || 50, 'EUR')}.
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Payout History</h2>

          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
            </div>
          ) : payouts.length === 0 ? (
            <p className="text-slate-500 text-center py-8">No payouts yet</p>
          ) : (
            <div className="space-y-3">
              {payouts.map((payout) => (
                <div
                  key={payout.id}
                  className="flex items-center justify-between p-4 bg-slate-50 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-slate-900">
                      {formatPrice(payout.amount, payout.currency)}
                    </p>
                    <p className="text-sm text-slate-500">
                      {payout.paid_at ? formatDate(payout.paid_at) : formatDate(payout.created_at)}
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 text-sm font-medium rounded ${
                      payout.status === 'paid'
                        ? 'bg-green-100 text-green-700'
                        : payout.status === 'pending'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {payout.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

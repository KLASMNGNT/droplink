import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { DashboardLayout } from '../../components/DashboardLayout';
import type { Drop } from '../../lib/types';
import { Package, Loader2 } from 'lucide-react';

export function AdminDrops() {
  const [drops, setDrops] = useState<Drop[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDrops();
  }, []);

  const loadDrops = async () => {
    try {
      const { data, error } = await supabase
        .from('drops')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setDrops(data || []);
    } catch (error) {
      console.error('Error loading drops:', error);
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
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const toggleActive = async (dropId: string, currentStatus: boolean) => {
    try {
      const { error } = await supabase
        .from('drops')
        .update({ is_active: !currentStatus })
        .eq('id', dropId);

      if (error) throw error;

      setDrops((prev) =>
        prev.map((d) => (d.id === dropId ? { ...d, is_active: !currentStatus } : d))
      );
    } catch (error) {
      console.error('Error toggling drop status:', error);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">All Drops</h1>
          <p className="text-slate-600 mt-1">Manage all platform drops</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">
                      Drop
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">
                      Price
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">
                      Views
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">
                      Created
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {drops.map((drop) => {
                    const isExpired = new Date(drop.expires_at) < new Date();

                    return (
                      <tr key={drop.id} className="hover:bg-slate-50">
                        <td className="px-6 py-4">
                          <p className="font-medium text-slate-900">{drop.title}</p>
                          <p className="text-sm text-slate-500">{drop.token}</p>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-slate-900">
                          {formatPrice(drop.price, drop.currency)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-slate-900">
                          {drop.view_count}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`px-2 py-1 text-xs font-medium rounded ${
                              !drop.is_active
                                ? 'bg-slate-100 text-slate-700'
                                : isExpired
                                ? 'bg-red-100 text-red-700'
                                : 'bg-green-100 text-green-700'
                            }`}
                          >
                            {!drop.is_active ? 'Inactive' : isExpired ? 'Expired' : 'Active'}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                          {formatDate(drop.created_at)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <button
                            onClick={() => toggleActive(drop.id, drop.is_active)}
                            className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                          >
                            {drop.is_active ? 'Deactivate' : 'Activate'}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { DashboardLayout } from '../components/DashboardLayout';
import type { Drop, File as DropFile, Order } from '../lib/types';
import {
  ArrowLeft,
  Copy,
  Eye,
  DollarSign,
  Download,
  Calendar,
  Clock,
  Loader2,
  CheckCircle,
  QrCode,
  ExternalLink,
} from 'lucide-react';

export function DropDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [drop, setDrop] = useState<Drop | null>(null);
  const [files, setFiles] = useState<DropFile[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [showQR, setShowQR] = useState(false);

  useEffect(() => {
    if (id) {
      loadDropData();
    }
  }, [id]);

  const loadDropData = async () => {
    try {
      const [dropResult, filesResult, ordersResult] = await Promise.all([
        supabase.from('drops').select('*').eq('id', id).maybeSingle(),
        supabase.from('files').select('*').eq('drop_id', id).order('display_order'),
        supabase.from('orders').select('*').eq('drop_id', id).order('created_at', { ascending: false }),
      ]);

      if (dropResult.error) throw dropResult.error;
      if (filesResult.error) throw filesResult.error;
      if (ordersResult.error) throw ordersResult.error;

      setDrop(dropResult.data);
      setFiles(filesResult.data || []);
      setOrders(ordersResult.data || []);
    } catch (error) {
      console.error('Error loading drop data:', error);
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
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const copyShareLink = () => {
    if (!drop) return;
    const shareUrl = `${window.location.origin}/l/${drop.token}`;
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleActive = async () => {
    if (!drop) return;

    try {
      const { error } = await supabase
        .from('drops')
        .update({ is_active: !drop.is_active })
        .eq('id', drop.id);

      if (error) throw error;

      setDrop({ ...drop, is_active: !drop.is_active });
    } catch (error) {
      console.error('Error toggling drop status:', error);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
        </div>
      </DashboardLayout>
    );
  }

  if (!drop) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <p className="text-slate-600">Drop not found</p>
        </div>
      </DashboardLayout>
    );
  }

  const shareUrl = `${window.location.origin}/l/${drop.token}`;
  const isExpired = new Date(drop.expires_at) < new Date();
  const totalRevenue = orders
    .filter((o) => o.status === 'paid')
    .reduce((sum, o) => sum + o.seller_net, 0);
  const totalSales = orders.filter((o) => o.status === 'paid').length;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to drops
        </button>

        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">{drop.title}</h1>
            {drop.description && (
              <p className="text-slate-600 mt-2">{drop.description}</p>
            )}
          </div>
          <button
            onClick={toggleActive}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              drop.is_active
                ? 'bg-red-100 text-red-700 hover:bg-red-200'
                : 'bg-green-100 text-green-700 hover:bg-green-200'
            }`}
          >
            {drop.is_active ? 'Deactivate' : 'Activate'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex items-center gap-3 mb-2">
              <Eye className="w-5 h-5 text-slate-400" />
              <span className="text-sm text-slate-600">Views</span>
            </div>
            <p className="text-3xl font-bold text-slate-900">{drop.view_count}</p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex items-center gap-3 mb-2">
              <DollarSign className="w-5 h-5 text-slate-400" />
              <span className="text-sm text-slate-600">Revenue</span>
            </div>
            <p className="text-3xl font-bold text-slate-900">
              {formatPrice(totalRevenue, drop.currency)}
            </p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex items-center gap-3 mb-2">
              <Download className="w-5 h-5 text-slate-400" />
              <span className="text-sm text-slate-600">Sales</span>
            </div>
            <p className="text-3xl font-bold text-slate-900">{totalSales}</p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex items-center gap-3 mb-2">
              <Clock className="w-5 h-5 text-slate-400" />
              <span className="text-sm text-slate-600">Status</span>
            </div>
            <p className="text-lg font-semibold">
              {!drop.is_active ? (
                <span className="text-slate-500">Inactive</span>
              ) : isExpired ? (
                <span className="text-red-600">Expired</span>
              ) : (
                <span className="text-green-600">Active</span>
              )}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Share Link</h2>
          <div className="flex gap-3">
            <input
              type="text"
              value={shareUrl}
              readOnly
              className="flex-1 px-4 py-3 border border-slate-300 rounded-lg bg-slate-50 text-slate-700"
            />
            <button
              onClick={copyShareLink}
              className="px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center gap-2"
            >
              {copied ? (
                <>
                  <CheckCircle className="w-5 h-5" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-5 h-5" />
                  Copy
                </>
              )}
            </button>
            <button
              onClick={() => window.open(shareUrl, '_blank')}
              className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
            >
              <ExternalLink className="w-5 h-5" />
            </button>
            <button
              onClick={() => setShowQR(!showQR)}
              className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
            >
              <QrCode className="w-5 h-5" />
            </button>
          </div>

          {showQR && (
            <div className="mt-4 p-6 bg-slate-50 rounded-lg text-center">
              <p className="text-sm text-slate-600 mb-4">Scan to access this drop</p>
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(shareUrl)}`}
                alt="QR Code"
                className="mx-auto border-4 border-white rounded-lg shadow-md"
              />
              <button
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = `https://api.qrserver.com/v1/create-qr-code/?size=500x500&data=${encodeURIComponent(shareUrl)}`;
                  link.download = `qr-${drop.token}.png`;
                  link.click();
                }}
                className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm"
              >
                Download QR Code
              </button>
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Files ({files.length})</h2>
          <div className="space-y-2">
            {files.map((file) => (
              <div
                key={file.id}
                className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"
              >
                <span className="text-slate-700">{file.filename}</span>
                <span className="text-sm text-slate-500">
                  {(file.file_size / 1024 / 1024).toFixed(2)} MB
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">
            Recent Orders ({orders.length})
          </h2>
          {orders.length === 0 ? (
            <p className="text-slate-500 text-center py-4">No orders yet</p>
          ) : (
            <div className="space-y-2">
              {orders.slice(0, 10).map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between p-4 bg-slate-50 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-slate-900">
                      {order.buyer_email.replace(/(.{3}).*(@.*)/, '$1***$2')}
                    </p>
                    <p className="text-sm text-slate-500">{formatDate(order.created_at)}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-slate-900">
                      {formatPrice(order.seller_net, order.currency)}
                    </p>
                    <span
                      className={`inline-block px-2 py-1 text-xs font-medium rounded ${
                        order.status === 'paid'
                          ? 'bg-green-100 text-green-700'
                          : order.status === 'refunded'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

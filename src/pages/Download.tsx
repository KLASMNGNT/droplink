import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import type { Drop, File as DropFile, Entitlement } from '../lib/types';
import { Download as DownloadIcon, CheckCircle, FileText, Image as ImageIcon, Film, Music, File as FileIcon, Loader2 } from 'lucide-react';

export function Download() {
  const { token } = useParams<{ token: string }>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [entitlement, setEntitlement] = useState<Entitlement | null>(null);
  const [drop, setDrop] = useState<Drop | null>(null);
  const [files, setFiles] = useState<DropFile[]>([]);
  const [downloading, setDownloading] = useState<string | null>(null);

  useEffect(() => {
    loadEntitlement();
  }, [token]);

  const loadEntitlement = async () => {
    if (!token) {
      setError('Invalid download link');
      setLoading(false);
      return;
    }

    try {
      const { data: entitlementData, error: entitlementError } = await supabase
        .from('entitlements')
        .select('*')
        .eq('id', token)
        .maybeSingle();

      if (entitlementError) throw entitlementError;

      if (!entitlementData) {
        setError('This download link is invalid or has expired');
        setLoading(false);
        return;
      }

      if (new Date(entitlementData.expires_at) < new Date()) {
        setError('This download link has expired');
        setLoading(false);
        return;
      }

      setEntitlement(entitlementData);

      const { data: dropData, error: dropError } = await supabase
        .from('drops')
        .select('*')
        .eq('id', entitlementData.drop_id)
        .single();

      if (dropError) throw dropError;
      setDrop(dropData);

      const { data: filesData, error: filesError } = await supabase
        .from('files')
        .select('*')
        .eq('drop_id', entitlementData.drop_id)
        .order('display_order', { ascending: true });

      if (filesError) throw filesError;
      setFiles(filesData || []);
    } catch (err: any) {
      console.error('Error loading entitlement:', err);
      setError('Failed to load download information');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (file: DropFile) => {
    if (!entitlement || !drop) return;

    setDownloading(file.id);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/download?dropId=${drop.id}&buyerEmail=${encodeURIComponent(entitlement.buyer_email)}&fileId=${file.id}`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          },
        }
      );

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Download failed');
      }

      const data = await response.json();

      const fileResponse = await fetch(data.url);
      const blob = await fileResponse.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = file.filename;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      await loadEntitlement();
    } catch (err: any) {
      console.error('Download error:', err);
      alert(err.message || 'Failed to download file');
    } finally {
      setDownloading(null);
    }
  };

  const handleDownloadAll = async () => {
    if (!entitlement || !drop || files.length === 0) return;

    setDownloading('all');

    try {
      for (const file of files) {
        await handleDownload(file);
        await new Promise(resolve => setTimeout(resolve, 500));
      }
    } catch (err: any) {
      console.error('Download all error:', err);
      alert(err.message || 'Failed to download all files');
    } finally {
      setDownloading(null);
    }
  };

  const getFileIcon = (mimeType: string) => {
    if (mimeType.startsWith('image/')) return <ImageIcon className="w-6 h-6" />;
    if (mimeType.startsWith('video/')) return <Film className="w-6 h-6" />;
    if (mimeType.startsWith('audio/')) return <Music className="w-6 h-6" />;
    if (mimeType.includes('pdf')) return <FileText className="w-6 h-6" />;
    return <FileIcon className="w-6 h-6" />;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    return `${(bytes / (1024 * 1024 * 1024)).toFixed(1)} GB`;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <Loader2 className="w-12 h-12 animate-spin text-blue-600" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 px-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">⚠️</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Access Denied</h1>
          <p className="text-slate-600 mb-6">{error}</p>
          <Link
            to="/"
            className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
          >
            Go to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-8 py-12 text-white text-center">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-3xl font-bold mb-2">Payment Successful!</h1>
            <p className="text-green-50">Your purchase is ready to download</p>
          </div>

          <div className="p-8">
            {drop && (
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-2">{drop.title}</h2>
                {drop.description && (
                  <p className="text-slate-600">{drop.description}</p>
                )}
              </div>
            )}

            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-slate-900">Your Files</h3>
                <div className="flex items-center gap-4">
                  <div className="text-sm text-slate-600">
                    Downloads: {entitlement?.download_count || 0}
                  </div>
                  {files.length > 1 && (
                    <button
                      onClick={handleDownloadAll}
                      disabled={downloading === 'all'}
                      className="px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-medium rounded-lg transition-colors flex items-center gap-2 text-sm"
                    >
                      {downloading === 'all' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Downloading...
                        </>
                      ) : (
                        <>
                          <DownloadIcon className="w-4 h-4" />
                          Download All
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>

              <div className="space-y-3">
                {files.map((file) => (
                  <div
                    key={file.id}
                    className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-200 hover:border-blue-300 transition-colors"
                  >
                    <div className="flex items-center gap-4 flex-1 min-w-0">
                      <div className="text-slate-400">
                        {getFileIcon(file.mime_type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-slate-900 truncate">
                          {file.filename}
                        </p>
                        <p className="text-sm text-slate-500">
                          {formatFileSize(file.file_size)}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDownload(file)}
                      disabled={downloading === file.id}
                      className="ml-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium rounded-lg transition-colors flex items-center gap-2"
                    >
                      {downloading === file.id ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Downloading...
                        </>
                      ) : (
                        <>
                          <DownloadIcon className="w-4 h-4" />
                          Download
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-semibold text-slate-900 mb-2">Important Information</h4>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• Save this link - you can download your files anytime before expiration</li>
                <li>• Download link sent to: {entitlement?.buyer_email}</li>
                <li>• Files expire on: {entitlement && new Date(entitlement.expires_at).toLocaleDateString()}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

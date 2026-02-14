import { ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Package, DollarSign, Settings, LogOut, Shield, Users, FileText } from 'lucide-react';

interface DashboardLayoutProps {
  children: ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const { profile, signOut, isAdmin } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  const navItems = [
    { path: '/dashboard', label: 'Drops', icon: Package },
    { path: '/dashboard/payouts', label: 'Payouts', icon: DollarSign },
    { path: '/dashboard/settings', label: 'Settings', icon: Settings },
  ];

  const adminNavItems = [
    { path: '/admin/users', label: 'Users', icon: Users },
    { path: '/admin/drops', label: 'All Drops', icon: Package },
    { path: '/admin/orders', label: 'Orders', icon: FileText },
    { path: '/admin/payouts', label: 'Payout Batches', icon: DollarSign },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-8">
              <Link to="/dashboard" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Package className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-slate-900">DropLink</span>
              </Link>

              <div className="hidden md:flex items-center gap-1">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      location.pathname === item.path
                        ? 'bg-blue-50 text-blue-700'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <item.icon className="w-4 h-4" />
                      {item.label}
                    </div>
                  </Link>
                ))}

                {isAdmin && (
                  <>
                    <div className="w-px h-6 bg-slate-300 mx-2" />
                    {adminNavItems.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                          location.pathname === item.path
                            ? 'bg-orange-50 text-orange-700'
                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <item.icon className="w-4 h-4" />
                          {item.label}
                        </div>
                      </Link>
                    ))}
                  </>
                )}
              </div>
            </div>

            <div className="flex items-center gap-4">
              {isAdmin && (
                <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-orange-100 text-orange-700 rounded-full text-xs font-medium">
                  <Shield className="w-3 h-3" />
                  Admin
                </div>
              )}
              <div className="text-sm text-slate-600 hidden sm:block">
                {profile?.display_name || 'User'}
              </div>
              <button
                onClick={handleSignOut}
                className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
                title="Sign out"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}

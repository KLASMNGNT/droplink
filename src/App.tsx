import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { PaddleProvider } from './contexts/PaddleContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { CreateDrop } from './pages/CreateDrop';
import { DropDetail } from './pages/DropDetail';
import { Payouts } from './pages/Payouts';
import { Settings } from './pages/Settings';
import { PublicDrop } from './pages/PublicDrop';
import { AdminUsers } from './pages/admin/AdminUsers';
import { AdminDrops } from './pages/admin/AdminDrops';
import { AdminOrders } from './pages/admin/AdminOrders';
import { AdminPayouts } from './pages/admin/AdminPayouts';
import { Download } from './pages/Download';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';
import Refund from './pages/Refund';
import Imprint from './pages/Imprint';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <PaddleProvider>
          <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/refund" element={<Refund />} />
          <Route path="/imprint" element={<Imprint />} />
          <Route path="/l/:token" element={<PublicDrop />} />
          <Route path="/download/:token" element={<Download />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/new"
            element={
              <ProtectedRoute>
                <CreateDrop />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/drops/:id"
            element={
              <ProtectedRoute>
                <DropDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/payouts"
            element={
              <ProtectedRoute>
                <Payouts />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/settings"
            element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/users"
            element={
              <ProtectedRoute requireAdmin>
                <AdminUsers />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/drops"
            element={
              <ProtectedRoute requireAdmin>
                <AdminDrops />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/orders"
            element={
              <ProtectedRoute requireAdmin>
                <AdminOrders />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/payouts"
            element={
              <ProtectedRoute requireAdmin>
                <AdminPayouts />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </PaddleProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;

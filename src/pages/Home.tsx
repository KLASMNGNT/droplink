import { Link } from 'react-router-dom';
import { Package, DollarSign, Clock, Shield, Zap, Globe } from 'lucide-react';

export function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      <nav className="bg-white/80 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Package className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900">DropLink</span>
            </div>
            <div className="flex items-center gap-4">
              <Link
                to="/login"
                className="px-4 py-2 text-slate-700 hover:text-slate-900 font-medium transition-colors"
              >
                Sign in
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-5xl sm:text-6xl font-bold text-slate-900 mb-6">
              Sell Digital Content
              <span className="block text-blue-600">In Seconds</span>
            </h1>
            <p className="text-xl text-slate-600 mb-8">
              Upload files, set a price, share a link. Get paid instantly when someone unlocks
              your content. No website needed.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/register"
                className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors text-lg"
              >
                Start Selling
              </Link>
              <a
                href="#features"
                className="w-full sm:w-auto px-8 py-4 border-2 border-slate-300 hover:border-slate-400 text-slate-700 font-semibold rounded-lg transition-colors text-lg"
              >
                Learn More
              </a>
            </div>
          </div>

          <div
            id="features"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
          >
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Instant Setup</h3>
              <p className="text-slate-600">
                Create a drop in minutes. Upload your files, set a price, and get a shareable link
                instantly.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Simple Pricing</h3>
              <p className="text-slate-600">
                Keep 87.5% of every sale. Transparent fees with no hidden costs. Get paid out
                twice monthly.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Secure Delivery</h3>
              <p className="text-slate-600">
                Files are protected until payment. Buyers get instant access after successful
                checkout.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-slate-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Auto Expiry</h3>
              <p className="text-slate-600">
                Set how long your drop is available. Perfect for limited releases and exclusive
                content.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center mb-4">
                <Globe className="w-6 h-6 text-slate-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Any File Type</h3>
              <p className="text-slate-600">
                Photos, videos, PDFs, audio, ZIP files, and more. Upload any digital content you
                want to sell.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center mb-4">
                <Package className="w-6 h-6 text-slate-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Track Everything</h3>
              <p className="text-slate-600">
                See views, sales, and revenue in real-time. Know exactly how your drops are
                performing.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Ready to start selling?
            </h2>
            <p className="text-xl text-slate-600 mb-8">
              Join creators already earning with DropLink
            </p>
            <Link
              to="/register"
              className="inline-block px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors text-lg"
            >
              Create Your First Drop
            </Link>
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Package className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-slate-900">DropLink</span>
              </div>
              <p className="text-slate-600 text-sm">
                Sell digital content instantly with secure, time-limited download links.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-slate-900 mb-3">Product</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#features" className="text-slate-600 hover:text-slate-900 transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <Link to="/register" className="text-slate-600 hover:text-slate-900 transition-colors">
                    Get Started
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-slate-900 mb-3">Legal</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/terms" className="text-slate-600 hover:text-slate-900 transition-colors">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="text-slate-600 hover:text-slate-900 transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/refund" className="text-slate-600 hover:text-slate-900 transition-colors">
                    Refund Policy
                  </Link>
                </li>
                <li>
                  <Link to="/imprint" className="text-slate-600 hover:text-slate-900 transition-colors">
                    Imprint
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-slate-900 mb-3">Company</h3>
              <ul className="space-y-2 text-sm">
                <li className="text-slate-600">KLAS Management LLC</li>
                <li>
                  <a
                    href="mailto:lucaabushanab@yahoo.de"
                    className="text-slate-600 hover:text-slate-900 transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-8 text-center text-slate-600 text-sm">
            <p>&copy; 2026 KLAS Management LLC. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function Imprint() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 md:p-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Legal Notice / Impressum</h1>
          <p className="text-slate-600 mb-8">Information according to § 5 TMG</p>

          <div className="prose prose-slate max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Company Information</h2>
              <div className="bg-slate-50 p-6 rounded-lg">
                <p className="text-slate-700 font-semibold text-lg mb-2">KLAS Management LLC</p>
                <p className="text-slate-700">1209 MOUNTAIN ROAD PL NE STE N</p>
                <p className="text-slate-700 mb-4">87110 Albuquerque, New Mexico</p>
                <p className="text-slate-700">United States of America</p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Represented By</h2>
              <div className="bg-slate-50 p-6 rounded-lg">
                <p className="text-slate-700">
                  <strong>Managing Director:</strong> Luca Abu Shanab
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Contact Information</h2>
              <div className="bg-slate-50 p-6 rounded-lg">
                <p className="text-slate-700 mb-2">
                  <strong>Email:</strong> lucaabushanab@yahoo.de
                </p>
                <p className="text-slate-700">
                  <strong>Website:</strong> droplink.app
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Dispute Resolution</h2>
              <p className="text-slate-700 mb-4">
                The European Commission provides a platform for online dispute resolution (ODR):
                <a
                  href="https://ec.europa.eu/consumers/odr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700 ml-1"
                >
                  https://ec.europa.eu/consumers/odr
                </a>
              </p>
              <p className="text-slate-700 mb-4">
                We are not obligated and not willing to participate in dispute resolution proceedings before a
                consumer arbitration board.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Liability for Content</h2>
              <p className="text-slate-700 mb-4">
                As a service provider, we are responsible for our own content on these pages in accordance with
                general laws. However, we are not obligated to monitor transmitted or stored third-party information
                or to investigate circumstances that indicate illegal activity.
              </p>
              <p className="text-slate-700 mb-4">
                Obligations to remove or block the use of information under general laws remain unaffected. However,
                liability in this regard is only possible from the time of knowledge of a concrete infringement.
                Upon becoming aware of corresponding legal violations, we will remove this content immediately.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Liability for Links</h2>
              <p className="text-slate-700 mb-4">
                Our website contains links to external third-party websites over whose content we have no control.
                Therefore, we cannot accept any liability for this external content. The respective provider or
                operator of the pages is always responsible for the content of the linked pages.
              </p>
              <p className="text-slate-700 mb-4">
                The linked pages were checked for possible legal violations at the time of linking. Illegal content
                was not recognizable at the time of linking. However, permanent monitoring of the content of the
                linked pages is not reasonable without concrete evidence of an infringement. Upon becoming aware of
                legal violations, we will remove such links immediately.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Copyright</h2>
              <p className="text-slate-700 mb-4">
                The content and works created by the site operators on these pages are subject to copyright law.
                Duplication, processing, distribution, and any kind of exploitation outside the limits of copyright
                require the written consent of the respective author or creator.
              </p>
              <p className="text-slate-700 mb-4">
                Downloads and copies of this site are only permitted for private, non-commercial use. Insofar as
                the content on this site was not created by the operator, the copyrights of third parties are
                respected. In particular, third-party content is identified as such. Should you nevertheless become
                aware of a copyright infringement, please inform us accordingly. Upon becoming aware of legal
                violations, we will remove such content immediately.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">User-Generated Content</h2>
              <p className="text-slate-700 mb-4">
                DropLink is a platform that allows users to upload and distribute digital content. Each user is
                solely responsible for the content they upload and distribute through our platform. KLAS Management
                LLC acts as a technical service provider and does not claim ownership of user-uploaded content.
              </p>
              <p className="text-slate-700 mb-4">
                If you believe that content on our platform infringes your intellectual property rights or violates
                applicable laws, please contact us immediately at lucaabushanab@yahoo.de with:
              </p>
              <ul className="list-disc pl-6 mb-4 text-slate-700">
                <li>A description of the copyrighted work or intellectual property that you claim has been infringed</li>
                <li>The URL or location of the allegedly infringing content</li>
                <li>Your contact information (name, address, email, phone number)</li>
                <li>A statement that you have a good faith belief that the use is not authorized</li>
                <li>A statement of accuracy and authorization to act on behalf of the rights holder</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Payment Processing</h2>
              <p className="text-slate-700 mb-4">
                Payment processing services are provided by Paddle.com Market Limited, a company incorporated in
                England and Wales. Paddle acts as the Merchant of Record for all transactions on the DropLink
                platform and is responsible for payment processing, tax calculation, and invoicing.
              </p>
              <p className="text-slate-700 mb-4">
                For payment-related inquiries or issues, please refer to Paddle's terms and support channels.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Data Protection</h2>
              <p className="text-slate-700 mb-4">
                For information about how we collect, use, and protect your personal data, please refer to our
                <Link to="/privacy" className="text-blue-600 hover:text-blue-700 mx-1">
                  Privacy Policy
                </Link>.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Third-Party Services</h2>
              <p className="text-slate-700 mb-4">
                Our platform uses the following third-party services:
              </p>
              <ul className="list-disc pl-6 mb-4 text-slate-700">
                <li><strong>Supabase:</strong> Database and authentication services</li>
                <li><strong>Vercel:</strong> Web hosting and content delivery</li>
                <li><strong>Paddle:</strong> Payment processing and merchant of record services</li>
              </ul>
              <p className="text-slate-700 mb-4">
                Each service provider operates according to their own terms of service and privacy policies.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

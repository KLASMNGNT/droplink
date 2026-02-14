import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function Privacy() {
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
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Privacy Policy</h1>
          <p className="text-slate-600 mb-8">Last updated: February 14, 2026</p>

          <div className="prose prose-slate max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Introduction</h2>
              <p className="text-slate-700 mb-4">
                KLAS Management LLC ("we", "our", or "us") respects your privacy and is committed to protecting
                your personal data. This Privacy Policy explains how we collect, use, disclose, and safeguard your
                information when you use the DropLink platform.
              </p>
              <p className="text-slate-700 mb-4">
                This policy complies with the EU General Data Protection Regulation (GDPR) and other applicable
                privacy laws.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">2. Information We Collect</h2>

              <h3 className="text-xl font-semibold text-slate-900 mb-3">2.1 Information You Provide</h3>
              <ul className="list-disc pl-6 mb-4 text-slate-700">
                <li><strong>Account Information:</strong> Email address, password (encrypted), and profile details</li>
                <li><strong>Seller Information:</strong> Payout details, business information for verification</li>
                <li><strong>Content Data:</strong> Files you upload, drop descriptions, pricing information</li>
                <li><strong>Communication Data:</strong> Messages you send to our support team</li>
              </ul>

              <h3 className="text-xl font-semibold text-slate-900 mb-3">2.2 Information Collected Automatically</h3>
              <ul className="list-disc pl-6 mb-4 text-slate-700">
                <li><strong>Usage Data:</strong> Pages visited, features used, time spent on the platform</li>
                <li><strong>Device Information:</strong> IP address, browser type, operating system</li>
                <li><strong>Transaction Data:</strong> Purchase history, download activity</li>
                <li><strong>Cookies:</strong> Session cookies for authentication and functionality</li>
              </ul>

              <h3 className="text-xl font-semibold text-slate-900 mb-3">2.3 Payment Information</h3>
              <p className="text-slate-700 mb-4">
                Payment information is collected and processed by Paddle.com Market Limited, our payment processor.
                We do not store your complete credit card information. Paddle acts as the Merchant of Record and
                handles all payment data in compliance with PCI-DSS standards.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">3. How We Use Your Information</h2>
              <p className="text-slate-700 mb-4">We use your information for the following purposes:</p>
              <ul className="list-disc pl-6 mb-4 text-slate-700">
                <li><strong>Service Delivery:</strong> To provide, maintain, and improve the DropLink platform</li>
                <li><strong>Account Management:</strong> To create and manage your account</li>
                <li><strong>Transaction Processing:</strong> To process purchases and facilitate downloads</li>
                <li><strong>Seller Payouts:</strong> To process payments to content creators</li>
                <li><strong>Communication:</strong> To send service-related emails and respond to inquiries</li>
                <li><strong>Security:</strong> To detect and prevent fraud, abuse, and security incidents</li>
                <li><strong>Legal Compliance:</strong> To comply with legal obligations and enforce our Terms</li>
                <li><strong>Analytics:</strong> To understand how users interact with our platform and improve our services</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Legal Basis for Processing (GDPR)</h2>
              <p className="text-slate-700 mb-4">
                If you are located in the European Economic Area (EEA), our legal basis for processing your
                personal data includes:
              </p>
              <ul className="list-disc pl-6 mb-4 text-slate-700">
                <li><strong>Contract Performance:</strong> Processing necessary to provide our services to you</li>
                <li><strong>Legitimate Interests:</strong> To improve our platform, prevent fraud, and ensure security</li>
                <li><strong>Legal Obligations:</strong> To comply with applicable laws and regulations</li>
                <li><strong>Consent:</strong> Where you have given explicit consent for specific processing activities</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Information Sharing and Disclosure</h2>

              <h3 className="text-xl font-semibold text-slate-900 mb-3">5.1 Third-Party Service Providers</h3>
              <p className="text-slate-700 mb-4">We share your information with trusted third-party providers:</p>
              <ul className="list-disc pl-6 mb-4 text-slate-700">
                <li><strong>Paddle:</strong> Payment processing and transaction management</li>
                <li><strong>Supabase:</strong> Database hosting and authentication services</li>
                <li><strong>Vercel:</strong> Application hosting and content delivery</li>
              </ul>
              <p className="text-slate-700 mb-4">
                These providers are contractually obligated to protect your data and use it only for the purposes
                we specify.
              </p>

              <h3 className="text-xl font-semibold text-slate-900 mb-3">5.2 Business Transfers</h3>
              <p className="text-slate-700 mb-4">
                If KLAS Management LLC is involved in a merger, acquisition, or sale of assets, your information
                may be transferred as part of that transaction. We will notify you of any such change.
              </p>

              <h3 className="text-xl font-semibold text-slate-900 mb-3">5.3 Legal Requirements</h3>
              <p className="text-slate-700 mb-4">
                We may disclose your information if required by law or in response to valid requests by public
                authorities (e.g., court orders, subpoenas).
              </p>

              <h3 className="text-xl font-semibold text-slate-900 mb-3">5.4 Public Information</h3>
              <p className="text-slate-700 mb-4">
                Drop titles, descriptions, and pricing set by sellers are publicly visible. Email addresses and
                personal information are never made public.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">6. Data Retention</h2>
              <p className="text-slate-700 mb-4">
                We retain your personal data for as long as necessary to provide our services and comply with legal
                obligations:
              </p>
              <ul className="list-disc pl-6 mb-4 text-slate-700">
                <li><strong>Account Data:</strong> Retained while your account is active and for 90 days after deletion</li>
                <li><strong>Transaction Records:</strong> Retained for 7 years for tax and accounting purposes</li>
                <li><strong>Content Files:</strong> Retained until you delete them or close your account</li>
                <li><strong>Usage Logs:</strong> Retained for 12 months for security and analytics purposes</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">7. Your Privacy Rights</h2>
              <p className="text-slate-700 mb-4">
                You have the following rights regarding your personal data:
              </p>
              <ul className="list-disc pl-6 mb-4 text-slate-700">
                <li><strong>Access:</strong> Request a copy of the personal data we hold about you</li>
                <li><strong>Correction:</strong> Request correction of inaccurate or incomplete data</li>
                <li><strong>Deletion:</strong> Request deletion of your personal data (right to be forgotten)</li>
                <li><strong>Portability:</strong> Request a copy of your data in a machine-readable format</li>
                <li><strong>Objection:</strong> Object to processing based on legitimate interests</li>
                <li><strong>Restriction:</strong> Request restriction of processing in certain circumstances</li>
                <li><strong>Withdraw Consent:</strong> Withdraw consent for processing where we rely on consent</li>
              </ul>
              <p className="text-slate-700 mb-4">
                To exercise these rights, contact us at lucaabushanab@yahoo.de. We will respond within 30 days.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">8. Data Security</h2>
              <p className="text-slate-700 mb-4">
                We implement industry-standard security measures to protect your data:
              </p>
              <ul className="list-disc pl-6 mb-4 text-slate-700">
                <li>Encryption of data in transit (TLS/SSL) and at rest</li>
                <li>Secure password hashing using bcrypt</li>
                <li>Regular security audits and vulnerability assessments</li>
                <li>Access controls and authentication for all services</li>
                <li>Monitoring and logging of security events</li>
              </ul>
              <p className="text-slate-700 mb-4">
                However, no method of transmission over the internet is 100% secure. While we strive to protect
                your data, we cannot guarantee absolute security.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">9. Cookies and Tracking</h2>
              <p className="text-slate-700 mb-4">
                We use essential cookies to provide our service:
              </p>
              <ul className="list-disc pl-6 mb-4 text-slate-700">
                <li><strong>Authentication Cookies:</strong> To keep you logged in and maintain your session</li>
                <li><strong>Security Cookies:</strong> To detect and prevent security threats</li>
              </ul>
              <p className="text-slate-700 mb-4">
                We do not use advertising or tracking cookies. You can manage cookies through your browser settings,
                but disabling essential cookies may limit functionality.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">10. International Data Transfers</h2>
              <p className="text-slate-700 mb-4">
                Your data may be transferred to and processed in the United States and other countries where our
                service providers operate. We ensure that appropriate safeguards are in place, including:
              </p>
              <ul className="list-disc pl-6 mb-4 text-slate-700">
                <li>Standard Contractual Clauses approved by the European Commission</li>
                <li>Adequacy decisions for certain countries</li>
                <li>Service providers certified under relevant privacy frameworks</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">11. Children's Privacy</h2>
              <p className="text-slate-700 mb-4">
                Our service is not intended for users under the age of 18. We do not knowingly collect personal
                information from children. If you believe we have collected information from a child, please
                contact us immediately.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">12. Changes to Privacy Policy</h2>
              <p className="text-slate-700 mb-4">
                We may update this Privacy Policy from time to time. We will notify you of any material changes
                by posting the new policy on this page and updating the "Last updated" date. For significant
                changes, we may provide additional notice via email.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">13. Contact Information</h2>
              <p className="text-slate-700 mb-4">
                If you have any questions about this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="bg-slate-50 p-4 rounded-lg">
                <p className="text-slate-700 font-semibold">KLAS Management LLC</p>
                <p className="text-slate-700">Data Protection Officer</p>
                <p className="text-slate-700">1209 MOUNTAIN ROAD PL NE STE N</p>
                <p className="text-slate-700">87110 Albuquerque, New Mexico</p>
                <p className="text-slate-700">United States</p>
                <p className="text-slate-700 mt-2">Email: lucaabushanab@yahoo.de</p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">14. Supervisory Authority</h2>
              <p className="text-slate-700 mb-4">
                If you are located in the EEA and believe we have not adequately addressed your privacy concerns,
                you have the right to lodge a complaint with your local data protection authority.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function Terms() {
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
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Terms of Service</h1>
          <p className="text-slate-600 mb-8">Last updated: February 14, 2026</p>

          <div className="prose prose-slate max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Agreement to Terms</h2>
              <p className="text-slate-700 mb-4">
                These Terms of Service constitute a legally binding agreement between you and KLAS Management LLC,
                governing your access to and use of the DropLink platform and services. By accessing or using our
                service, you agree to be bound by these Terms.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">2. Service Description</h2>
              <p className="text-slate-700 mb-4">
                DropLink is a digital content distribution platform that enables creators ("Sellers") to share and
                monetize digital content through time-limited download links. Buyers can purchase access to digital
                content for a limited time period.
              </p>
              <p className="text-slate-700 mb-4">
                Our services include:
              </p>
              <ul className="list-disc pl-6 mb-4 text-slate-700">
                <li>Creation and hosting of digital content drops</li>
                <li>Secure payment processing through Paddle</li>
                <li>Time-limited download access for purchased content</li>
                <li>Seller dashboard and analytics</li>
                <li>Payout management for sellers</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">3. User Accounts</h2>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">3.1 Registration</h3>
              <p className="text-slate-700 mb-4">
                To use certain features of our service, you must register for an account. You agree to provide
                accurate, current, and complete information during registration and to update such information to
                keep it accurate, current, and complete.
              </p>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">3.2 Account Security</h3>
              <p className="text-slate-700 mb-4">
                You are responsible for maintaining the confidentiality of your account credentials and for all
                activities that occur under your account. You agree to notify us immediately of any unauthorized
                access to or use of your account.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Seller Terms</h2>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">4.1 Content Requirements</h3>
              <p className="text-slate-700 mb-4">
                As a Seller, you represent and warrant that:
              </p>
              <ul className="list-disc pl-6 mb-4 text-slate-700">
                <li>You own or have the necessary rights to distribute all content you upload</li>
                <li>Your content does not infringe upon the intellectual property rights of any third party</li>
                <li>Your content does not violate any applicable laws or regulations</li>
                <li>Your content does not contain malware, viruses, or other harmful code</li>
              </ul>

              <h3 className="text-xl font-semibold text-slate-900 mb-3">4.2 Prohibited Content</h3>
              <p className="text-slate-700 mb-4">
                You may not upload or distribute content that:
              </p>
              <ul className="list-disc pl-6 mb-4 text-slate-700">
                <li>Is illegal, harmful, threatening, abusive, or offensive</li>
                <li>Infringes on intellectual property rights</li>
                <li>Contains adult content or pornography</li>
                <li>Promotes violence, hate speech, or discrimination</li>
                <li>Contains personal information of third parties without consent</li>
              </ul>

              <h3 className="text-xl font-semibold text-slate-900 mb-3">4.3 Pricing and Fees</h3>
              <p className="text-slate-700 mb-4">
                Sellers set their own prices for content. DropLink charges a platform fee of 12.5% on each transaction.
                The remaining 87.5% is credited to your seller account balance. Payment processing fees are included
                in the platform fee.
              </p>

              <h3 className="text-xl font-semibold text-slate-900 mb-3">4.4 Payouts</h3>
              <p className="text-slate-700 mb-4">
                Sellers may request payouts of their available balance subject to our minimum payout threshold and
                verification requirements. Payouts are typically processed within 5-7 business days. We reserve the
                right to hold funds for up to 30 days to cover potential refunds or disputes.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Buyer Terms</h2>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">5.1 Purchase and Access</h3>
              <p className="text-slate-700 mb-4">
                When you purchase access to content, you receive a time-limited download link. The default access
                period is 24 hours from the time of purchase, unless otherwise specified by the seller. You are
                responsible for downloading the content within this timeframe.
              </p>

              <h3 className="text-xl font-semibold text-slate-900 mb-3">5.2 License</h3>
              <p className="text-slate-700 mb-4">
                Purchase of content grants you a personal, non-exclusive, non-transferable license to use the content
                for your personal use only. You may not redistribute, resell, or commercially exploit the content.
              </p>

              <h3 className="text-xl font-semibold text-slate-900 mb-3">5.3 No Warranties</h3>
              <p className="text-slate-700 mb-4">
                Content is provided by independent sellers. KLAS Management LLC does not warrant the quality,
                accuracy, or fitness for any particular purpose of seller content. We are not responsible for
                disputes between buyers and sellers regarding content quality.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">6. Payment Terms</h2>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">6.1 Payment Processing</h3>
              <p className="text-slate-700 mb-4">
                All payments are processed securely through Paddle.com Market Limited, our authorized payment
                processor. By making a purchase, you agree to Paddle's terms and conditions. KLAS Management LLC
                does not store your payment information.
              </p>

              <h3 className="text-xl font-semibold text-slate-900 mb-3">6.2 Currency and Taxes</h3>
              <p className="text-slate-700 mb-4">
                Prices are displayed in USD. Applicable taxes, including VAT and sales tax, will be calculated
                and collected at checkout based on your location. Paddle acts as the Merchant of Record and is
                responsible for tax compliance.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">7. Refund Policy</h2>
              <p className="text-slate-700 mb-4">
                Due to the nature of digital content, all sales are generally final. However, we offer refunds
                within 14 days of purchase in the following circumstances:
              </p>
              <ul className="list-disc pl-6 mb-4 text-slate-700">
                <li>Technical issues prevented download or access to the content</li>
                <li>Content is materially different from its description</li>
                <li>Content is corrupted or incomplete</li>
              </ul>
              <p className="text-slate-700 mb-4">
                To request a refund, contact us at lucaabushanab@yahoo.de with your order details. Refunds are
                issued at our discretion. For more details, see our Refund Policy.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">8. Intellectual Property</h2>
              <p className="text-slate-700 mb-4">
                The DropLink platform, including its design, features, and functionality, is owned by KLAS Management
                LLC and is protected by international copyright, trademark, and other intellectual property laws.
              </p>
              <p className="text-slate-700 mb-4">
                Sellers retain all rights to their content. By uploading content, sellers grant KLAS Management LLC
                a limited license to host, display, and distribute the content through the platform for the purpose
                of providing the service.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">9. Limitation of Liability</h2>
              <p className="text-slate-700 mb-4">
                To the maximum extent permitted by law, KLAS Management LLC shall not be liable for any indirect,
                incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether
                incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses.
              </p>
              <p className="text-slate-700 mb-4">
                Our total liability to you for all claims arising out of or relating to these Terms or your use of
                the service shall not exceed the amount you paid us in the twelve months preceding the claim.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">10. Termination</h2>
              <p className="text-slate-700 mb-4">
                We reserve the right to suspend or terminate your account and access to the service at any time,
                with or without notice, for conduct that we believe violates these Terms or is harmful to other
                users, us, or third parties, or for any other reason in our sole discretion.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">11. Governing Law</h2>
              <p className="text-slate-700 mb-4">
                These Terms shall be governed by and construed in accordance with the laws of the State of New Mexico,
                United States, without regard to its conflict of law provisions. Any legal action or proceeding arising
                under these Terms shall be brought exclusively in the courts located in Albuquerque, New Mexico.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">12. Changes to Terms</h2>
              <p className="text-slate-700 mb-4">
                We reserve the right to modify these Terms at any time. We will notify users of any material changes
                by posting the new Terms on this page and updating the "Last updated" date. Your continued use of the
                service after such changes constitutes acceptance of the new Terms.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">13. Contact Information</h2>
              <p className="text-slate-700 mb-4">
                If you have any questions about these Terms, please contact us:
              </p>
              <div className="bg-slate-50 p-4 rounded-lg">
                <p className="text-slate-700 font-semibold">KLAS Management LLC</p>
                <p className="text-slate-700">1209 MOUNTAIN ROAD PL NE STE N</p>
                <p className="text-slate-700">87110 Albuquerque, New Mexico</p>
                <p className="text-slate-700">United States</p>
                <p className="text-slate-700 mt-2">Managing Director: Luca Abu Shanab</p>
                <p className="text-slate-700">Email: lucaabushanab@yahoo.de</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

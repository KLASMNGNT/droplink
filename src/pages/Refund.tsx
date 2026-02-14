import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function Refund() {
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
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Refund Policy</h1>
          <p className="text-slate-600 mb-8">Last updated: February 14, 2026</p>

          <div className="prose prose-slate max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Overview</h2>
              <p className="text-slate-700 mb-4">
                At KLAS Management LLC, we want you to be satisfied with your purchases on the DropLink platform.
                Due to the digital nature of the content sold through our service, all sales are generally final.
                However, we understand that issues can arise, and we are committed to handling refund requests
                fairly and promptly.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">2. Refund Eligibility</h2>
              <p className="text-slate-700 mb-4">
                You may be eligible for a refund within 14 days of purchase if you experience one of the following:
              </p>

              <h3 className="text-xl font-semibold text-slate-900 mb-3">2.1 Technical Issues</h3>
              <ul className="list-disc pl-6 mb-4 text-slate-700">
                <li>The download link does not work or has expired before the stated time limit</li>
                <li>Technical problems prevented you from accessing or downloading the content</li>
                <li>The file is corrupted, incomplete, or cannot be opened</li>
                <li>The file format is different from what was advertised</li>
              </ul>

              <h3 className="text-xl font-semibold text-slate-900 mb-3">2.2 Misrepresentation</h3>
              <ul className="list-disc pl-6 mb-4 text-slate-700">
                <li>The content is materially different from its description</li>
                <li>The content is substantially incomplete or missing advertised components</li>
                <li>The file size or quality is significantly lower than described</li>
              </ul>

              <h3 className="text-xl font-semibold text-slate-900 mb-3">2.3 Duplicate Purchase</h3>
              <ul className="list-disc pl-6 mb-4 text-slate-700">
                <li>You accidentally purchased the same content multiple times</li>
                <li>You were charged multiple times for a single transaction due to a processing error</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">3. Non-Refundable Situations</h2>
              <p className="text-slate-700 mb-4">
                Refunds will NOT be granted in the following circumstances:
              </p>
              <ul className="list-disc pl-6 mb-4 text-slate-700">
                <li>You have successfully downloaded the content and it meets the description</li>
                <li>You changed your mind after purchasing</li>
                <li>You did not download the content within the access period (default 24 hours)</li>
                <li>You lack the necessary software or hardware to use the content</li>
                <li>You did not read or understand the product description before purchasing</li>
                <li>You provided an incorrect email address and did not contact us within the access period</li>
                <li>More than 14 days have passed since the purchase date</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">4. How to Request a Refund</h2>

              <h3 className="text-xl font-semibold text-slate-900 mb-3">4.1 Contact Us</h3>
              <p className="text-slate-700 mb-4">
                To request a refund, please email us at lucaabushanab@yahoo.de with the following information:
              </p>
              <ul className="list-disc pl-6 mb-4 text-slate-700">
                <li>Your order ID or transaction reference</li>
                <li>Email address used for the purchase</li>
                <li>Date of purchase</li>
                <li>Drop title or product name</li>
                <li>Detailed explanation of the issue</li>
                <li>Screenshots or error messages (if applicable)</li>
              </ul>

              <h3 className="text-xl font-semibold text-slate-900 mb-3">4.2 Response Time</h3>
              <p className="text-slate-700 mb-4">
                We aim to respond to all refund requests within 2 business days. We may request additional
                information or evidence to evaluate your claim. Please cooperate with our investigation to
                expedite the process.
              </p>

              <h3 className="text-xl font-semibold text-slate-900 mb-3">4.3 Decision Process</h3>
              <p className="text-slate-700 mb-4">
                Each refund request is reviewed individually. We reserve the right to approve or deny refund
                requests at our discretion based on the circumstances and evidence provided. If we need to
                contact the seller for clarification, this may extend the review period.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Refund Processing</h2>

              <h3 className="text-xl font-semibold text-slate-900 mb-3">5.1 Approved Refunds</h3>
              <p className="text-slate-700 mb-4">
                If your refund is approved:
              </p>
              <ul className="list-disc pl-6 mb-4 text-slate-700">
                <li>Your access to the content will be revoked</li>
                <li>The refund will be processed through Paddle, our payment processor</li>
                <li>Funds will be returned to your original payment method</li>
                <li>You will receive a confirmation email once the refund is initiated</li>
              </ul>

              <h3 className="text-xl font-semibold text-slate-900 mb-3">5.2 Processing Time</h3>
              <p className="text-slate-700 mb-4">
                Once approved, refunds are typically processed within 5-7 business days. However, it may take
                additional time for the funds to appear in your account depending on your bank or card issuer.
                This can take up to 10 business days.
              </p>

              <h3 className="text-xl font-semibold text-slate-900 mb-3">5.3 Partial Refunds</h3>
              <p className="text-slate-700 mb-4">
                In certain circumstances, we may offer a partial refund if the issue affects only part of the
                content or can be partially resolved. Any partial refund offer will be communicated to you
                before processing.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">6. Chargebacks</h2>
              <p className="text-slate-700 mb-4">
                We strongly encourage you to contact us directly before initiating a chargeback with your bank
                or credit card company. Chargebacks can take weeks to resolve and may result in:
              </p>
              <ul className="list-disc pl-6 mb-4 text-slate-700">
                <li>Immediate suspension of your account</li>
                <li>Loss of access to all purchased content</li>
                <li>Inability to make future purchases</li>
                <li>Additional fees charged by payment processors</li>
              </ul>
              <p className="text-slate-700 mb-4">
                Most issues can be resolved much faster by working with us directly. If you have already initiated
                a chargeback, please contact us immediately so we can work with you and your financial institution
                to resolve the matter.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">7. Seller Impact</h2>
              <p className="text-slate-700 mb-4">
                When a refund is issued:
              </p>
              <ul className="list-disc pl-6 mb-4 text-slate-700">
                <li>The seller's earnings for that transaction will be deducted from their balance</li>
                <li>If the seller has already received a payout, we reserve the right to deduct the amount from future earnings</li>
                <li>Sellers will be notified of refunds issued for their content</li>
                <li>Excessive refund requests for a seller's content may result in review of their account</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">8. Prevention</h2>
              <p className="text-slate-700 mb-4">
                To minimize the need for refunds, we recommend:
              </p>
              <ul className="list-disc pl-6 mb-4 text-slate-700">
                <li><strong>Buyers:</strong> Carefully read the drop description and check file formats before purchasing</li>
                <li><strong>Buyers:</strong> Ensure you have the necessary software to open the files</li>
                <li><strong>Buyers:</strong> Download content promptly within the access period</li>
                <li><strong>Buyers:</strong> Verify your email address is correct before purchasing</li>
                <li><strong>Sellers:</strong> Provide accurate and detailed descriptions of your content</li>
                <li><strong>Sellers:</strong> Test your files before uploading to ensure they are complete and functional</li>
                <li><strong>Sellers:</strong> Be responsive to buyer questions and support requests</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">9. Dispute Resolution</h2>
              <p className="text-slate-700 mb-4">
                If you disagree with our refund decision, you may:
              </p>
              <ul className="list-disc pl-6 mb-4 text-slate-700">
                <li>Request a review by a senior team member by replying to our decision email</li>
                <li>Provide additional evidence or information that was not previously considered</li>
                <li>Contact us to discuss alternative solutions or compensation</li>
              </ul>
              <p className="text-slate-700 mb-4">
                We are committed to treating all users fairly and will carefully consider any additional
                information you provide.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">10. Changes to Refund Policy</h2>
              <p className="text-slate-700 mb-4">
                We reserve the right to modify this Refund Policy at any time. Changes will be effective
                immediately upon posting to this page. Your continued use of the platform after changes
                constitutes acceptance of the updated policy.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">11. Contact Information</h2>
              <p className="text-slate-700 mb-4">
                For refund requests or questions about this policy, please contact us:
              </p>
              <div className="bg-slate-50 p-4 rounded-lg">
                <p className="text-slate-700 font-semibold">KLAS Management LLC</p>
                <p className="text-slate-700">Customer Support</p>
                <p className="text-slate-700">1209 MOUNTAIN ROAD PL NE STE N</p>
                <p className="text-slate-700">87110 Albuquerque, New Mexico</p>
                <p className="text-slate-700">United States</p>
                <p className="text-slate-700 mt-2">Email: lucaabushanab@yahoo.de</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

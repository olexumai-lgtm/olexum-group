import React from 'react';
import Layout from '@/components/Layout';

export default function TermsOfService() {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-24 md:py-32 max-w-4xl">
        <h1 className="text-3xl md:text-4xl font-bold mb-8 text-white">Terms of Service</h1>
        <div className="prose prose-invert max-w-none text-gray-300 space-y-6">
          <p>Last updated: {new Date().toLocaleDateString()}</p>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">1. Agreement to Terms</h2>
            <p>
              By accessing our website at olexum.solutions, you agree to be bound by these terms of service, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">2. Use License</h2>
            <p>
              Permission is granted to temporarily download one copy of the materials (information or software) on Olexum Group's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>modify or copy the materials;</li>
              <li>use the materials for any commercial purpose, or for any public display (commercial or non-commercial);</li>
              <li>attempt to decompile or reverse engineer any software contained on Olexum Group's website;</li>
              <li>remove any copyright or other proprietary notations from the materials; or</li>
              <li>transfer the materials to another person or "mirror" the materials on any other server.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">3. Disclaimer</h2>
            <p>
              The materials on Olexum Group's website are provided on an 'as is' basis. Olexum Group makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">4. Limitations</h2>
            <p>
              In no event shall Olexum Group or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Olexum Group's website, even if Olexum Group or a Olexum Group authorized representative has been notified orally or in writing of the possibility of such damage.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">5. Accuracy of Materials</h2>
            <p>
              The materials appearing on Olexum Group's website could include technical, typographical, or photographic errors. Olexum Group does not warrant that any of the materials on its website are accurate, complete or current. Olexum Group may make changes to the materials contained on its website at any time without notice. However Olexum Group does not make any commitment to update the materials.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">6. Links</h2>
            <p>
              Olexum Group has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by Olexum Group of the site. Use of any such linked website is at the user's own risk.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">7. Modifications</h2>
            <p>
              Olexum Group may revise these terms of service for its website at any time without notice. By using this website you are agreeing to be bound by the then current version of these terms of service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">8. SMS Communications</h2>
            <p>
              Olexum Group LLC may send SMS text messages to customers who have explicitly opted in by submitting a form on our website. Messages are transactional in nature and limited to appointment confirmations, reminders, and service-related notifications. Message frequency varies per appointment. Message and data rates may apply. You may opt out at any time by replying STOP to any message, or get help by replying HELP. We do not sell, share, or rent your mobile phone number or SMS opt-in information to third parties for marketing purposes. No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">9. Governing Law</h2>
            <p>
              These terms and conditions are governed by and construed in accordance with the laws and you irrevocably submit to the exclusive jurisdiction of the courts in that State or location.
            </p>
          </section>
        </div>
      </div>
    </Layout>
  );
}

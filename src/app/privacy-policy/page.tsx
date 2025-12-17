
export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
        <p className="text-gray-600 mb-8">Last Updated: December 17, 2025</p>
        
        <div className="prose prose-blue max-w-none text-gray-700">
          <p className="mb-6">
            Cloud Sweeper ("we", "our", or "us") is committed to protecting your privacy. 
            This Privacy Policy explains how we collect, use, and safeguard your information 
            when you use our mobile application.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">1. Information We Collect</h2>
          
          <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">1.1 Account Information</h3>
          <p className="mb-3">When you authenticate with Cloud Sweeper, we collect:</p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>Your email address</li>
            <li>Your name (if provided by the authentication service)</li>
            <li>Profile picture (if available)</li>
            <li>Authentication tokens</li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">1.2 Cloud Service Data</h3>
          <p className="mb-3">To provide duplicate detection services, we access:</p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>Email metadata (subject, sender, date)</li>
            <li>Calendar event information</li>
            <li>Contact details</li>
            <li>Task information</li>
            <li>File metadata (name, size, type)</li>
            <li>Photo metadata</li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">1.3 Usage Information</h3>
          <p className="mb-3">We may collect information about how you use the app:</p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>Features used</li>
            <li>Actions performed</li>
            <li>Error logs and crash reports</li>
          </ul>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">2. How We Use Your Information</h2>
          <p className="mb-3">We use your information to:</p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>Provide and maintain our services</li>
            <li>Detect and identify duplicate items</li>
            <li>Improve app functionality and user experience</li>
            <li>Troubleshoot technical issues</li>
            <li>Communicate with you about the service</li>
          </ul>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">3. Data Storage and Security</h2>
          
          <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">3.1 Local Storage</h3>
          <p className="mb-3">All your data is stored locally on your device using secure storage mechanisms:</p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>Authentication tokens are encrypted</li>
            <li>User preferences are stored securely</li>
            <li>Cache data is stored locally</li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">3.2 No Server Storage</h3>
          <p className="mb-3">
            We do NOT store your data on our servers. All processing happens on your device.
          </p>

          <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">3.3 Security Measures</h3>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>End-to-end encryption for authentication</li>
            <li>Secure token storage using device keychain</li>
            <li>OAuth 2.0 authentication protocols</li>
            <li>No password storage</li>
          </ul>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">4. Third-Party Services</h2>
          
          <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">4.1 Google Services</h3>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>Gmail API</li>
            <li>Google Calendar API</li>
            <li>Google Contacts API</li>
            <li>Google Drive API</li>
            <li>Google Photos API</li>
            <li>Google Tasks API</li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">4.2 Microsoft Services</h3>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>Microsoft Graph API</li>
            <li>Outlook API</li>
            <li>OneDrive API</li>
          </ul>

          <p className="mb-4">
            These services have their own privacy policies. We recommend reviewing them.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">5. Data Sharing</h2>
          <p className="mb-3">
            We do NOT sell, trade, or share your personal information with third parties, except:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>When required by law</li>
            <li>To protect our rights and safety</li>
            <li>With your explicit consent</li>
          </ul>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">6. Your Rights</h2>
          <p className="mb-3">You have the right to:</p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>Access your data</li>
            <li>Merge your data</li>
            <li>Delete your data</li>
            <li>Revoke app permissions</li>
            <li>Disconnect your accounts</li>
          </ul>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">7. Data Retention</h2>
          <p className="mb-3">
            Your data is retained only while you use the app. When you:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>Logout: All local data is cleared</li>
            <li>Uninstall: All app data is removed</li>
            <li>Revoke access: Tokens are invalidated</li>
          </ul>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">8. Children's Privacy</h2>
          <p className="mb-4">
            Cloud Sweeper is not intended for children under 13. We do not knowingly 
            collect information from children under 13.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">9. Changes to Privacy Policy</h2>
          <p className="mb-4">
            We may update this Privacy Policy from time to time. We will notify you of 
            any changes by posting the new Privacy Policy in the app.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">10. Contact Us</h2>
          <p className="mb-3">
            If you have questions about this Privacy Policy, contact us at:
          </p>
          <p className="font-semibold mb-6">Email: anands2959@gmail.com</p>

          <div className="border-t border-gray-200 pt-6 mt-6">
            <p className="text-center italic">
              By using Cloud Sweeper, you agree to this Privacy Policy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
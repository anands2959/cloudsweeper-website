'use client';

export default function AccountDeletion() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Account Deletion</h1>
        
        <div className="prose prose-blue max-w-none text-gray-700">
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">How to Delete Your Account</h2>
          <p>CloudSweeper is designed with your privacy in mind. We automatically delete all your personal data when you log out or uninstall the app.</p>
          
          <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Automatic Data Deletion</h3>
          <p>When you choose to log out of CloudSweeper or uninstall the application from your device, we automatically:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Remove all authentication tokens stored locally on your device</li>
            <li>Remove any cached data related to your cloud accounts</li>
            <li>Remove all locally stored personal data and app preferences</li>
            <li>Clear any usage analytics associated with your account</li>
          </ul>
          
          <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Data Processing Location</h3>
          <p>All data processing occurs locally on your device. We do not store the content of your emails, contacts, calendar events, or files on our servers. Cloud Sweeper does NOT maintain user accounts or store personal data on any servers. All authentication tokens and temporary data are stored locally on your device and are removed when you log out or uninstall the app.</p>
          
          
          <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Data Retention Policy</h3>
          <p>Our data retention policy is simple:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Active Account:</strong> Data is retained only for the duration of your active session</li>
            <li><strong>Logged Out:</strong> All locally stored data is deleted immediately</li>
            <li><strong>Uninstalled:</strong> All locally stored data is deleted immediately</li>
          </ul>
          
          <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Manual Account Deletion</h3>
          <p>If you wish to manually delete your account:</p>
          <ol className="list-decimal pl-6 space-y-2">
            <li>Open the CloudSweeper app</li>
            <li>Go to Settings</li>
            <li>Select "Logout"</li>
            <li>Confirm your decision</li>
          </ol>
          <p>All locally stored data is deleted immediately when you log out or uninstall the app.</p>
          
          <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Questions About Data Deletion</h3>
          <p>If you have any questions about our data deletion practices or need assistance with account deletion, please contact us at:</p>
          <p className="font-semibold">anands2959@gmail.com</p>
          
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mt-8">
            <p className="text-blue-700"><strong>Note:</strong> CloudSweeper does not store copies of your cloud data. All scanning and duplicate detection happens locally on your device, ensuring your privacy is protected at all times.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
import React, { useState } from 'react';
import { changeAdminCredentials } from '../../services/api';
import { Save, Shield } from 'lucide-react';

export default function AdminSecurity() {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!currentPassword) {
      setError("Please enter your current password to verify your identity.");
      return;
    }

    if (newPassword && newPassword !== confirmPassword) {
      setError("New passwords do not match!");
      return;
    }

    setLoading(true);
    try {
      await changeAdminCredentials({
        currentPassword,
        newEmail,
        newPassword
      });

      setMessage("Security credentials updated successfully!");
      setCurrentPassword('');
      setNewEmail('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to update credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 max-w-2xl mx-auto mt-4">
      <div className="flex items-center gap-2 border-b pb-4 mb-6">
        <Shield className="text-navy w-6 h-6" />
        <h2 className="text-2xl font-bold text-navy">Security Settings</h2>
      </div>

      {message && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-4 font-medium">
          {message}
        </div>
      )}

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4 font-medium">
          {error}
        </div>
      )}

      <form onSubmit={handleUpdate} className="space-y-6">
        
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <h3 className="text-sm font-bold text-gray-700 mb-4 uppercase tracking-wider">Verify Identity</h3>
          <div>
            <label className="block text-sm font-bold mb-1 text-gray-700">Current Password (Required)</label>
            <input 
              type="password" 
              value={currentPassword} 
              onChange={e => setCurrentPassword(e.target.value)}
              className="w-full border p-2.5 rounded outline-none focus:border-navy focus:ring-1 focus:ring-navy" 
              placeholder="Enter current password" 
              required
            />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
          <h3 className="text-sm font-bold text-gray-700 mb-4 uppercase tracking-wider">Update Details (Optional)</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold mb-1 text-gray-700">New Email Address</label>
              <input 
                type="email" 
                value={newEmail} 
                onChange={e => setNewEmail(e.target.value)}
                className="w-full border p-2.5 rounded outline-none focus:border-blue-500" 
                placeholder="Leave blank to keep current email" 
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold mb-1 text-gray-700">New Password</label>
                <input 
                  type="password" 
                  value={newPassword} 
                  onChange={e => setNewPassword(e.target.value)}
                  className="w-full border p-2.5 rounded outline-none focus:border-blue-500" 
                  placeholder="Leave blank to keep current" 
                  minLength={6}
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1 text-gray-700">Confirm New Password</label>
                <input 
                  type="password" 
                  value={confirmPassword} 
                  onChange={e => setConfirmPassword(e.target.value)}
                  className="w-full border p-2.5 rounded outline-none focus:border-blue-500" 
                  placeholder="Confirm new password" 
                />
              </div>
            </div>
          </div>
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="w-full bg-navy text-yellow px-6 py-3 rounded-lg font-bold hover:bg-yellow hover:text-navy transition-colors flex items-center justify-center gap-2 shadow-md disabled:opacity-50"
        >
          <Save size={20} /> {loading ? 'Updating Credentials...' : 'Save Security Settings'}
        </button>

      </form>
    </div>
  );
}

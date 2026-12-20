import { useState } from 'react';
import { ShieldCheck, KeyRound, Loader2 } from 'lucide-react';
import { adminService } from '../../services/adminService';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function SettingsSection() {
  const { admin } = useAuth();
  const { showToast } = useToast();

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    setError('');

    if (!currentPassword || !newPassword || !confirmPassword) {
      return setError('All password fields are required.');
    }
    if (newPassword.length < 8) {
      return setError('New password must be at least 8 characters long.');
    }
    if (newPassword !== confirmPassword) {
      return setError('New password and confirmation do not match.');
    }

    setSaving(true);
    try {
      await adminService.updatePassword({
        currentPassword,
        newPassword,
        confirmPassword,
      });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      showToast('Administrator password updated successfully.');
    } catch (err) {
      setError(err.message || 'Failed to update password.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl space-y-7">
      <div>
        <h1 className="font-serif text-4xl font-medium text-[#0F2A1A]">Settings</h1>
        <p className="mt-1.5 text-sm text-bark/65">
          Manage your single-admin account security and active session.
        </p>
      </div>

      {/* Single-Admin Enforcement Status Card */}
      <div className="rounded-2xl border border-forest/10 bg-white p-6 shadow-sm sm:p-7">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D6F5E3] text-[#0F5A33]">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-serif text-2xl font-medium text-[#0F2A1A]">
              Single-Admin Role Enforcement Active
            </h2>
            <p className="text-xs text-bark/60">
              Public registration and secondary admin creation are permanently disabled.
            </p>
          </div>
        </div>

        <dl className="mt-6 divide-y divide-forest/10 border-t border-forest/10 text-sm">
          <div className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-center">
            <dt className="text-bark/60">Email</dt>
            <dd className="font-medium text-[#0F2A1A]">
              {admin?.email || 'admin@bluecorn.example'}
            </dd>
          </div>
          <div className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-center">
            <dt className="text-bark/60">Role &amp; Status</dt>
            <dd className="inline-flex items-center gap-2 font-medium text-[#0F2A1A]">
              <span className="h-2 w-2 rounded-full bg-emerald-600" />
              <span>{String(admin?.role || 'admin').toLowerCase()} · Active</span>
            </dd>
          </div>
        </dl>
      </div>

      {/* Change Password Card */}
      <form
        onSubmit={handlePasswordUpdate}
        className="space-y-5 rounded-2xl border border-forest/10 bg-white p-6 shadow-sm sm:p-7"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cream text-forest">
            <KeyRound className="h-4 w-4" />
          </div>
          <h2 className="font-serif text-2xl font-medium text-[#0F2A1A]">Update Password</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-bark/75">
              Current Password
            </label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              autoComplete="current-password"
              className="input-field bg-[#FAF8F2]"
              required
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-bark/75">
                New Password
              </label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                autoComplete="new-password"
                className="input-field bg-[#FAF8F2]"
                required
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-bark/75">
                Confirm New Password
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                autoComplete="new-password"
                className="input-field bg-[#FAF8F2]"
                required
              />
            </div>
          </div>
        </div>

        {error && (
          <p className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full bg-[#0F2A1A] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-all hover:bg-forest-light hover:shadow-soft disabled:opacity-60"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <KeyRound className="h-4 w-4" />
          )}
          <span>Update Password</span>
        </button>
      </form>
    </div>
  );
}

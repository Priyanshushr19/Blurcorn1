import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Loader2, ArrowLeft } from 'lucide-react';
import CompanyLogo from '../components/common/CompanyLogo';
import SEOHead from '../components/common/SEOHead';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function AdminLogin() {
  const { login, isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      return setError('Please enter your administrator email and password.');
    }

    setSubmitting(true);
    setError('');
    try {
      const adminUser = await login({ email: email.trim(), password });
      if (!adminUser || adminUser.role !== 'ADMIN') {
        throw new Error('Invalid email or password.');
      }
      showToast('Welcome back to Bluecorn Admin.');
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      setError(err.message || 'Invalid credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-cream px-5 py-12">
      <SEOHead title="Admin Login" />

      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center text-center">
          <CompanyLogo showSubtext />
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.24em] text-gold-dark">
            Administrator Access
          </p>
        </div>

        <div className="rounded-[32px] border border-forest/10 bg-ivory p-8 shadow-soft sm:p-10">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-forest text-gold-light">
              <Lock className="h-4 w-4" />
            </div>
            <div>
              <h1 className="font-serif text-2xl font-medium text-forest">Sign In</h1>
              <p className="text-xs text-bark/60">Single-admin management console</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-bark/75">
                Admin Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                autoComplete="email"
                className="input-field"
                required
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-bark/75">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                className="input-field"
                required
              />
            </div>

            {error && (
              <p className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                {error}
              </p>
            )}

            <button type="submit" disabled={submitting} className="btn-primary w-full">
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                'Sign In to Dashboard'
              )}
            </button>
          </form>
        </div>

        <div className="mt-6 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-bark/60 transition-colors hover:text-forest"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to Website
          </Link>
        </div>
      </div>
    </div>
  );
}

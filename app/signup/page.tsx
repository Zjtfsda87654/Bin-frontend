'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import logo from '../../assest/logo.webp';
import { ArrowRight, Shield, User, Mail, Lock } from 'lucide-react';

export default function SignupPage() {
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [accountType, setAccountType] = useState('individual');

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      if (password.length < 6) {
        setError('Password must be at least 6 characters long');
        setIsLoading(false);
        return;
      }

      const finalUsername =
        username.trim() || fullName.toLowerCase().replace(/\s+/g, '');

      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: finalUsername,
          fullName,
          email,
          password,
          accountType,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Registration failed');
      }

      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));

      // ✅ FIX: correct routing
      if (data.user?.accountType === 'company') {
        router.push('/company/dashboard'); // 🔥 IMPORTANT FIX
      } else {
        router.push('/chat');
      }
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f5f7] dark:bg-zinc-950 flex items-center justify-center px-4 py-8 relative">
      <div className="w-full max-w-md">
        <div className="bg-white dark:bg-zinc-900 rounded-3xl shadow-2xl border border-gray-200 dark:border-zinc-800 overflow-hidden">
          {/* HEADER */}
          <div className="px-6 pt-8 pb-6 border-b border-gray-100 dark:border-zinc-800">
            <div className="flex items-center justify-between mb-6">
              <img src={logo.src} alt="Logo" className="w-8 h-8" />

              <button
                onClick={() => router.push('/')}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 text-xl cursor-pointer">
                ✕
              </button>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
              Create an account
            </h2>

            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Join the future of AI conversations
            </p>
          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-2xl text-sm">
                {error}
              </div>
            )}

            {/* FULL NAME */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Full Name
              </label>

              <div className="relative">
                <User
                  className="absolute left-4 top-4 text-gray-400"
                  size={20}
                />

                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-2xl focus:outline-none focus:border-purple-500 transition-all"
                  placeholder="John Doe"
                  required
                />
              </div>
            </div>

            {/* USERNAME */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Username
              </label>

              <div className="relative">
                <User
                  className="absolute left-4 top-4 text-gray-400"
                  size={20}
                />

                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-2xl focus:outline-none focus:border-purple-500 transition-all"
                  placeholder="username (optional)"
                />
              </div>
            </div>

            {/* EMAIL */}
            <div>
              <label className="block text-sm font-semibold mb-2">Email</label>

              <div className="relative">
                <Mail
                  className="absolute left-4 top-4 text-gray-400"
                  size={20}
                />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-2xl focus:outline-none focus:border-purple-500 transition-all"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Password
              </label>

              <div className="relative">
                <Lock
                  className="absolute left-4 top-4 text-gray-400"
                  size={20}
                />

                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  className="w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-2xl focus:outline-none focus:border-purple-500 transition-all"
                  placeholder="6-characters"
                />

                <Shield
                  className="absolute right-4 top-4 text-gray-400"
                  size={20}
                />
              </div>
            </div>

            {/* ACCOUNT TYPE */}
            <div>
              <label className="block text-sm font-semibold mb-3">
                Account Type
              </label>

              <div className="flex gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="accountType"
                    value="individual"
                    checked={accountType === 'individual'}
                    onChange={() => setAccountType('individual')}
                    className="w-4 h-4 accent-purple-600"
                  />
                  <span className="text-sm">Individual</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="accountType"
                    value="company"
                    checked={accountType === 'company'}
                    onChange={() => setAccountType('company')}
                    className="w-4 h-4 accent-purple-600"
                  />
                  <span className="text-sm">Company</span>
                </label>
              </div>
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-2xl font-semibold flex items-center justify-center gap-2">
              {isLoading ? 'Creating account...' : 'Create Account'}
              {!isLoading && <ArrowRight size={18} />}
            </button>

            {/* LOGIN */}
            <div className="text-center text-sm text-gray-500">
              Already have an account?{' '}
              <Link href="/login" className="text-purple-600">
                Sign in
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import logo from '../../assest/logo.webp';
import { ArrowRight, Shield, User, Mail, Lock, Building2 } from 'lucide-react';

export default function SignupPage() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [accountType, setAccountType] = useState<'individual' | 'company'>(
    'individual',
  );
  const [companyName, setCompanyName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      if (password.length < 6) {
        setError('Password must be at least 6 characters long');
        return;
      }

      if (!firstName.trim()) {
        setError('First name is required');
        return;
      }

      if (accountType === 'company' && !companyName.trim()) {
        setError('Company name is required');
        return;
      }

      // ✅ firstName + lastName ko join karke fullName banao
      const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();

      const finalUsername =
        username.trim() || firstName.toLowerCase().replace(/\s+/g, '');

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/auth/register`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            username: finalUsername,
            fullName, // ✅ combined naam backend ko
            email,
            password,
            accountType,
            companyName:
              accountType === 'company' ? companyName.trim() : undefined,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Registration failed');
      }

      // ✅ User data mein firstName lastName bhi save karo
      const userToStore = {
        ...data.user,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
      };

      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(userToStore));

      router.push('/chat');
    } catch (err: any) {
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
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-2xl text-sm">
                {error}
              </div>
            )}

            {/* ✅ FIRST NAME + LAST NAME — side by side */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-semibold mb-2">
                  First Name
                </label>
                <div className="relative">
                  <User
                    className="absolute left-3 top-3.5 text-gray-400"
                    size={18}
                  />
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full pl-9 pr-3 py-3 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-2xl focus:outline-none focus:border-purple-500 transition-all text-sm"
                    placeholder="John"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Last Name
                </label>
                <div className="relative">
                  <User
                    className="absolute left-3 top-3.5 text-gray-400"
                    size={18}
                  />
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full pl-9 pr-3 py-3 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-2xl focus:outline-none focus:border-purple-500 transition-all text-sm"
                    placeholder="Doe"
                  />
                </div>
              </div>
            </div>

            {/* USERNAME */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Username{' '}
                <span className="text-gray-400 font-normal">(optional)</span>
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
                  placeholder="johndoe"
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
                  placeholder="Min 6 characters"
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
              <div className="grid grid-cols-2 gap-3">
                <label
                  className={`flex items-center gap-3 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                    accountType === 'individual'
                      ? 'border-purple-500 bg-purple-50 dark:bg-purple-950/30'
                      : 'border-gray-200 dark:border-zinc-700 hover:border-gray-300'
                  }`}>
                  <input
                    type="radio"
                    name="accountType"
                    value="individual"
                    checked={accountType === 'individual'}
                    onChange={() => setAccountType('individual')}
                    className="hidden"
                  />
                  <User
                    size={20}
                    className={
                      accountType === 'individual'
                        ? 'text-purple-600'
                        : 'text-gray-400'
                    }
                  />
                  <span
                    className={`text-sm font-medium ${accountType === 'individual' ? 'text-purple-700 dark:text-purple-400' : ''}`}>
                    Individual
                  </span>
                </label>

                <label
                  className={`flex items-center gap-3 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                    accountType === 'company'
                      ? 'border-purple-500 bg-purple-50 dark:bg-purple-950/30'
                      : 'border-gray-200 dark:border-zinc-700 hover:border-gray-300'
                  }`}>
                  <input
                    type="radio"
                    name="accountType"
                    value="company"
                    checked={accountType === 'company'}
                    onChange={() => setAccountType('company')}
                    className="hidden"
                  />
                  <Building2
                    size={20}
                    className={
                      accountType === 'company'
                        ? 'text-purple-600'
                        : 'text-gray-400'
                    }
                  />
                  <span
                    className={`text-sm font-medium ${accountType === 'company' ? 'text-purple-700 dark:text-purple-400' : ''}`}>
                    Company
                  </span>
                </label>
              </div>
            </div>

            {/* COMPANY NAME */}
            {accountType === 'company' && (
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Company Name
                </label>
                <div className="relative">
                  <Building2
                    className="absolute left-4 top-4 text-gray-400"
                    size={20}
                  />
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    required
                    className="w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-2xl focus:outline-none focus:border-purple-500 transition-all"
                    placeholder="Your Company Name"
                  />
                </div>
              </div>
            )}

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-2xl font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-60">
              {isLoading ? 'Creating account...' : 'Create Account'}
              {!isLoading && <ArrowRight size={18} />}
            </button>

            <div className="text-center text-sm text-gray-500">
              Already have an account?{' '}
              <Link
                href="/login"
                className="text-purple-600 font-medium hover:underline">
                Sign in
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

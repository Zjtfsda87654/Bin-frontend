'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function PaymentSuccess() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [status, setStatus] = useState<'loading' | 'success' | 'failed'>(
    'loading',
  );
  const [tokens, setTokens] = useState<number | null>(null);
  const [plan, setPlan] = useState<string>('');
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    const sessionId = searchParams.get('session_id');

    if (!sessionId) {
      router.push('/');
      return;
    }

    // ✅ Backend se fresh user status fetch karo
    const fetchStatus = async () => {
      try {
        const token = localStorage.getItem('token');

        if (!token) {
          router.push('/login');
          return;
        }

        // Webhook process hone ka thoda wait karo
        await new Promise((resolve) => setTimeout(resolve, 1500));

        const res = await fetch(`${API}/api/payment/my-status`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = await res.json();

        if (!res.ok) throw new Error(data.message);

        // ✅ Token balance update karo localStorage mein
        const stored = JSON.parse(localStorage.getItem('user') || '{}');
        const updatedUser = {
          ...stored,
          currentPlan: data.user?.currentPlan || stored.currentPlan,
          lastPaymentSession: sessionId,
        };
        localStorage.setItem('user', JSON.stringify(updatedUser));

        // ✅ Tokens show karo
        setTokens(data.tokenBalance?.tokens ?? null);
        setPlan(data.user?.currentPlan || '');
        setStatus('success');
      } catch (err) {
        console.error('Payment success error:', err);
        setStatus('failed');
      }
    };

    fetchStatus();
  }, [searchParams, router]);

  // ✅ Countdown timer — 5 seconds baad redirect
  useEffect(() => {
    if (status !== 'success') return;

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);

          // ✅ Company owner → company page, individual → chat
          const user = JSON.parse(localStorage.getItem('user') || '{}');
          if (user?.accountType === 'company' || user?.role === 'owner') {
            router.push('/chat');
          } else {
            router.push('/chat');
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [status, router]);

  return (
    <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center px-4">
      {/* ── LOADING ───────────────────────────────────── */}
      {status === 'loading' && (
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-6" />
          <p className="text-xl font-medium">Verifying payment...</p>
          <p className="text-gray-500 mt-2 text-sm">Please wait a moment</p>
        </div>
      )}

      {/* ── SUCCESS ───────────────────────────────────── */}
      {status === 'success' && (
        <div className="text-center max-w-md">
          {/* Icon */}
          <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-5xl">🎉</span>
          </div>

          <h1 className="text-3xl font-bold text-green-400 mb-3">
            Payment Successful!
          </h1>

          <p className="text-gray-300 mb-6">
            Your plan has been activated successfully.
          </p>

          {/* ✅ Plan + Tokens info */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-6 space-y-3">
            {plan && (
              <div className="flex justify-between items-center">
                <span className="text-gray-400 text-sm">Active Plan</span>
                <span className="text-white font-semibold capitalize">
                  {plan}
                </span>
              </div>
            )}

            {tokens !== null && (
              <div className="flex justify-between items-center">
                <span className="text-gray-400 text-sm">Available Tokens</span>
                <span className="text-purple-400 font-bold text-lg">
                  {tokens.toLocaleString()}
                </span>
              </div>
            )}
          </div>

          {/* Countdown */}
          <p className="text-gray-500 text-sm">
            Redirecting in{' '}
            <span className="text-purple-400 font-bold">{countdown}</span>{' '}
            seconds...
          </p>

          {/* Manual redirect */}
          <button
            onClick={() => {
              const user = JSON.parse(localStorage.getItem('user') || '{}');
              if (user?.accountType === 'company' || user?.role === 'owner') {
                router.push('/chat');
              } else {
                router.push('/chat');
              }
            }}
            className="mt-4 px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-xl text-sm font-medium transition-colors cursor-pointer">
            Go Now →
          </button>
        </div>
      )}

      {/* ── FAILED ────────────────────────────────────── */}
      {status === 'failed' && (
        <div className="text-center max-w-md">
          <div className="w-24 h-24 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-5xl">❌</span>
          </div>

          <h1 className="text-3xl font-bold text-red-400 mb-3">
            Something went wrong
          </h1>

          <p className="text-gray-400 mb-6">
            Payment may have been processed. Please check your account or try
            again.
          </p>

          <div className="flex gap-3 justify-center">
            <button
              onClick={() => router.push('/pricing')}
              className="px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-xl text-sm font-medium transition-colors cursor-pointer">
              Try Again
            </button>

            <button
              onClick={() => router.push('/chat')}
              className="px-6 py-2 border border-gray-700 hover:border-gray-500 rounded-xl text-sm font-medium transition-colors cursor-pointer">
              Go to Chat
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

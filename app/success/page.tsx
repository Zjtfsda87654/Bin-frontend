'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import axios from 'axios';

const API = process.env.NEXT_PUBLIC_API_URL;

export default function PaymentSuccess() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [status, setStatus] = useState('loading');
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const sessionId = searchParams.get('session_id');

    if (!sessionId) {
      router.push('/');
      return;
    }

    const token = localStorage.getItem('token');

    const verifyPayment = async () => {
      try {
        const res = await axios.get(
          `${API}/api/payment/session-status/${sessionId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        const data = res.data;

        // =========================
        // FIX: correct status check
        // =========================
        if (data.status === 'paid' || data.status === 'complete') {
          setStatus('success');
          setUserData(data.user);

          // =========================
          // update localStorage safely
          // =========================
          const stored = JSON.parse(localStorage.getItem('user') || '{}');

          const updatedUser = {
            ...stored,
            tokens: data.user?.tokens ?? stored.tokens,
          };

          localStorage.setItem('user', JSON.stringify(updatedUser));

          // redirect after success
          setTimeout(() => router.push('/chat'), 3000);
        } else {
          setStatus('loading'); // retry instead of fail immediately

          // retry once more (webhook delay fix)
          setTimeout(verifyPayment, 2000);
        }
      } catch (err) {
        console.error('Payment verify error:', err);
        setStatus('failed');
      }
    };

    // initial delay for webhook sync
    const timer = setTimeout(verifyPayment, 2000);

    return () => clearTimeout(timer);
  }, [searchParams, router]);

  return (
    <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
      {status === 'loading' && (
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-xl">Payment verify ho rahi hai...</p>
        </div>
      )}

      {status === 'success' && (
        <div className="text-center">
          <div className="text-6xl mb-4">🎉</div>

          <h1 className="text-3xl font-bold text-green-400 mb-2">
            Payment Successful!
          </h1>

          <p className="text-gray-300 mb-4">
            Aapke account mein{' '}
            <span className="text-purple-400 font-bold">
              {userData?.tokens}
            </span>{' '}
            tokens add ho gaye hain
          </p>

          <p className="text-gray-500">Chat page pe redirect ho raha hai...</p>
        </div>
      )}

      {status === 'failed' && (
        <div className="text-center">
          <div className="text-6xl mb-4">❌</div>

          <h1 className="text-3xl font-bold text-red-400 mb-2">
            Payment Failed
          </h1>

          <button
            onClick={() => router.push('/pricing')}
            className="mt-4 px-6 py-2 bg-purple-600 rounded-xl">
            Dobara Try Karo
          </button>
        </div>
      )}
    </div>
  );
}

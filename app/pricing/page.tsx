'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, Star, X } from 'lucide-react';
import { CiGlobe } from 'react-icons/ci';
import { BsThreeDots } from 'react-icons/bs';
import { HiMenu } from 'react-icons/hi';
import logo from '../../assest/logo.webp';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

type Plan = {
  _id: string;
  name: string;
  description: string;
  price: number;
  tokens: number;
  features: string[];
  popular: boolean;
  monthlyMessages?: string;
  stripePriceId: string;
  isActive: boolean;
};

export default function PricingPage() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const router = useRouter();

  // ─── FETCH PLANS ─────────────────────────────────────
  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const res = await fetch(`${API}/api/payment/plans`);
        const data = await res.json();
        setPlans(data.plans || []);
      } catch (err) {
        console.error('Plans fetch error:', err);
      }
    };

    fetchPlans();
  }, []);

  // ─── BUY PLAN ────────────────────────────────────────
  const handleBuy = async (planId: string) => {
    const token = localStorage.getItem('token');

    if (!token) {
      router.push('/login');
      return;
    }

    setLoading(planId);

    try {
      const res = await fetch(`${API}/api/payment/create-checkout-session`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ planId }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Payment failed');
      }

      if (!data.url) {
        throw new Error('Stripe URL missing from backend');
      }

      // ✅ Stripe checkout page pe redirect
      window.location.href = data.url;
    } catch (err: any) {
      console.error('Payment error:', err.message);
      alert(err.message || 'Payment failed. Please try again.');
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-purple-50/30 to-white dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950 mt-10">
      <div className="max-w-7xl mx-auto">
        {/* ── NAVBAR ─────────────────────────────────── */}
        <nav className="bg-[#ffffff54] dark:bg-zinc-900/80 backdrop-blur-md -mt-10 top-0 z-50 w-full border-gray-200 dark:border-zinc-800">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
            <div
              onClick={() => router.push('/chat')}
              className="flex items-center gap-2 cursor-pointer">
              <img src={logo.src} alt="Logo" className="w-7 h-7" />
              <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
                Bineric
              </h1>
            </div>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-4">
              <BsThreeDots size={18} />
              <div className="flex items-center gap-1.5 cursor-pointer">
                <CiGlobe size={20} />
                <span className="font-semibold">EN</span>
              </div>
              <button
                onClick={() => router.push('/pricing')}
                className="bg-black dark:bg-white text-white dark:text-black px-5 py-2.5 rounded-2xl text-sm font-medium">
                Buy Plans
              </button>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden">
              {isMobileMenuOpen ? <X size={28} /> : <HiMenu size={28} />}
            </button>
          </div>

          {/* Mobile menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden border-t border-gray-100 dark:border-zinc-800 px-4 py-4 space-y-3">
              <button
                onClick={() => router.push('/chat')}
                className="w-full text-left py-2 text-gray-700 dark:text-gray-300">
                Go to Chat
              </button>
              <button
                onClick={() => router.push('/login')}
                className="w-full text-left py-2 text-gray-700 dark:text-gray-300">
                Login
              </button>
            </div>
          )}
        </nav>

        {/* ── HERO ───────────────────────────────────── */}
        <section className="max-w-7xl mx-auto py-16 md:py-24 px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
              Simple, Transparent Pricing
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-lg mt-5 max-w-2xl mx-auto">
              Choose the perfect AI plan for your workflow.
            </p>
          </div>

          {/* ── PLANS GRID ─────────────────────────────── */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {/* Loading skeleton */}
            {plans.length === 0 && (
              <div className="col-span-full text-center py-20">
                <div className="w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                <p className="text-gray-400">Loading plans...</p>
              </div>
            )}

            {plans.map((plan) => (
              <div
                key={plan._id}
                className={`relative border rounded-3xl p-8 flex flex-col transition-all ${
                  plan.popular
                    ? 'border-purple-500 bg-gradient-to-b from-purple-50 to-white dark:from-purple-950/30 dark:to-zinc-900 shadow-lg shadow-purple-100 dark:shadow-purple-950/20'
                    : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900'
                }`}>
                {/* Popular badge */}
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <div className="bg-purple-600 text-white px-4 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1">
                      <Star size={12} />
                      MOST POPULAR
                    </div>
                  </div>
                )}

                {/* Plan name */}
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {plan.name}
                </h3>

                <p className="text-gray-500 mt-2 text-sm">{plan.description}</p>

                {/* Price */}
                <div className="flex items-end gap-2 mt-6">
                  <div className="text-5xl font-bold text-gray-900 dark:text-white">
                    ${(plan.price / 100).toFixed(0)}
                  </div>
                  <div className="pb-2 text-gray-500 text-sm">/month</div>
                </div>

                {/* Tokens */}
                <div className="mt-3 inline-flex items-center gap-2 bg-purple-100 dark:bg-purple-950/40 text-purple-700 dark:text-purple-400 px-3 py-1.5 rounded-lg text-sm font-semibold">
                  ⚡ {plan.tokens?.toLocaleString()} Tokens/month
                </div>

                {plan.monthlyMessages && (
                  <p className="text-xs text-gray-400 mt-1">
                    {plan.monthlyMessages}
                  </p>
                )}

                {/* Features */}
                <ul className="mt-6 space-y-3 flex-1">
                  {plan.features?.map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-sm text-gray-700 dark:text-gray-300">
                      <Check
                        size={16}
                        className="text-green-500 mt-0.5 shrink-0"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Buy button */}
                <button
                  onClick={() => handleBuy(plan._id)}
                  disabled={loading === plan._id}
                  className={`w-full mt-6 py-3 rounded-xl font-semibold text-white transition-all cursor-pointer disabled:opacity-60 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 hover:opacity-90 shadow-md shadow-purple-200 dark:shadow-purple-950/30'
                      : 'bg-black dark:bg-white dark:text-black hover:bg-gray-800 dark:hover:bg-gray-100'
                  }`}>
                  {loading === plan._id ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Processing...
                    </span>
                  ) : (
                    'Buy Now'
                  )}
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

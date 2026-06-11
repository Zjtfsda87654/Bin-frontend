'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { Check, Star, X } from 'lucide-react';
import { CiGlobe } from 'react-icons/ci';
import { BsThreeDots } from 'react-icons/bs';
import { HiMenu } from 'react-icons/hi';
import logo from '../../assest/logo.webp';

export default function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(null);
  const router = useRouter();
  const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const res = await axios.get(`${API}/api/payment/plans`);
        setPlans(res.data.plans || []);
      } catch (err) {
        console.error('Plans fetch error:', err);
      }
    };

    fetchPlans();
  }, [API]);

  const handleBuy = async (planId) => {
    try {
      const token = localStorage.getItem('token');

      if (!token) {
        router.push('/login');
        return;
      }

      setLoading(planId);

      const res = await axios.post(
        `${API}/api/payment/create-checkout-session`,
        { planId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      console.log('Stripe session response:', res.data);

      if (!res.data?.url) {
        throw new Error('Stripe URL missing from backend');
      }

      window.location.href = res.data.url;
    } catch (err) {
      console.error('Payment error:', err?.response?.data || err.message);
      alert('Payment failed. Check console.');
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-purple-50/30 to-white dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950 mt-10">
      <div className="max-w-7xl mx-auto">
        {/* NAVBAR */}
        <nav className="bg-[#ffffff54] dark:bg-zinc-900/80 backdrop-blur-md -mt-10 top-0 z-50 w-full border-gray-200 dark:border-zinc-800">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
            <div
              onClick={() => router.push('/chat')}
              className="flex -ml-16 items-center gap-2 cursor-pointer">
              <img src={logo.src} alt="Logo" className="w-7 h-7" />
              <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
                Bineric
              </h1>
            </div>

            <div className="hidden md:flex items-center gap-4 -mr-18">
              <BsThreeDots size={18} />

              <div className="flex items-center gap-1.5 cursor-pointer">
                <CiGlobe size={20} />
                <span className="font-semibold">EN</span>
              </div>

              <button
                onClick={() => router.push('/pricing')}
                className="bg-black dark:bg-white text-white dark:text-black px-5 py-2.5 rounded-2xl">
                Buy Plans
              </button>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden">
              {isMobileMenuOpen ? <X size={28} /> : <HiMenu size={28} />}
            </button>
          </div>
        </nav>

        {/* HERO */}
        <section className="max-w-7xl mx-auto py-16 md:py-24 px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
              Simple, Transparent Pricing
            </h2>

            <p className="text-gray-500 dark:text-gray-400 text-lg mt-5 max-w-2xl mx-auto">
              Choose the perfect AI plan for your workflow.
            </p>
          </div>

          {/* PLANS */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mt-24">
            {plans.length === 0 && (
              <div className="col-span-full text-center py-20">
                <p className="text-gray-500 text-lg">No plans found.</p>
              </div>
            )}

            {plans.map((plan) => (
              <div
                key={plan._id}
                className="border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-3xl p-8">
                {plan.popular && (
                  <div className="bg-purple-600 text-white px-3 py-1 rounded-full text-xs inline-flex items-center gap-1 mb-3">
                    <Star size={14} />
                    MOST POPULAR
                  </div>
                )}

                <h3 className="text-2xl font-bold">{plan.name}</h3>

                <p className="text-gray-500 mt-2">{plan.description}</p>

                <div className="flex mt-6 items-center gap-2">
                  <div className="text-5xl font-bold">
                    ${(plan.price / 100).toFixed(0)}
                  </div>

                  <div className="mt-4">
                    <p className="text-gray-500">/month</p>
                  </div>
                </div>

                <div className="mt-4 text-purple-600 font-bold">
                  {plan.tokens?.toLocaleString()} Tokens
                </div>

                <div className="text-sm text-gray-400">
                  {plan.monthlyMessages}
                </div>

                <div className="mt-4">
                  <ul className="space-y-3">
                    {plan.features?.map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-sm text-gray-700">
                        <span className="text-green-500 font-bold">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => handleBuy(plan._id)}
                  disabled={loading === plan._id}
                  className="w-full mt-6 py-3 cursor-pointer rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white">
                  {loading === plan._id ? 'Processing...' : 'Buy Now'}
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

'use client';

import { useEffect, useState, useRef } from 'react';
import logo from '../assest/logo.webp';
import Link from 'next/link';
import {
  Moon,
  Sun,
  X,
  Menu,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  Star,
  Code2,
  Braces,
  ArrowRight,
  Send,
  Check,
  Plus,
  User,
  Mail,
  Terminal,
} from 'lucide-react';
import {
  FaXTwitter,
  FaLinkedin,
  FaInstagram,
  FaFacebookF,
} from 'react-icons/fa6';
import { useRouter } from 'next/navigation';

export default function Home() {
  const [darkMode, setDarkMode] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();
  const shapesRef = useRef<HTMLDivElement>(null);
  const [isAnnual, setIsAnnual] = useState(false);
  const [activeTab, setActiveTab] = useState<'chat' | 'api' | 'code'>('chat');
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First one open by default

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  useEffect(() => {
    const container = shapesRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { left, top, width, height } = container.getBoundingClientRect();
      const x = (e.clientX - left) / width - 0.5;
      const y = (e.clientY - top) / height - 0.5;

      const shapes = container.querySelectorAll('.floating-shape');
      shapes.forEach((shape, index) => {
        const depth = (index + 1) * 25;
        (shape as HTMLElement).style.transform = `
          translate(${x * depth}px, ${y * depth}px) 
          rotate(${x * 8}deg)
        `;
      });
    };

    container.addEventListener('mousemove', handleMouseMove);
    return () => container.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const faqs = [
    {
      q: 'What is Bineric Lynx?',
      a: 'Bineric Lynx is our flagship European language model, fine-tuned for European languages including Norwegian, Swedish, Danish, and Finnish. It is built on Qwen 30B and optimised for the Nordic and broader European context. Lynx is available through the Bineric API and Bineric AI chat interface.',
    },
    {
      q: 'Which AI models are included?',
      a: 'Bineric gives you access to 30+ leading models including Bineric Lynx, GPT-4o, Claude 3.5, Gemini 1.5, Llama 3.1, Mistral, and many more. You can switch between models instantly.',
    },
    {
      q: 'Is there a free plan?',
      a: 'Yes! We offer a generous free plan with limited usage. Perfect for testing and light use. You can upgrade anytime to unlock higher limits and advanced features.',
    },
    {
      q: 'How does pricing work?',
      a: 'We offer flexible monthly and annual plans. Pay only for what you use with our usage-based pricing. Enterprise plans with custom limits and dedicated support are also available.',
    },
    {
      q: 'Is my data secure and GDPR compliant?',
      a: 'Yes. Bineric Lynx is fully EU-hosted and GDPR-ready from day one. Your data never leaves Europe unless you choose otherwise. We take privacy very seriously.',
    },
    {
      q: 'Can I use Bineric for commercial projects?',
      a: 'Absolutely. You can use Bineric in commercial products, apps, and services. Check our Terms of Service for detailed licensing information.',
    },
    {
      q: 'Do you offer API access?',
      a: 'Yes. Our powerful API is available with simple integration. Supports all models including Bineric Lynx with high speed and reliability.',
    },
  ];

  const tabs = [
    { id: 'chat', label: 'Chat', icon: MessageSquare },
    { id: 'api', label: 'API', icon: Terminal },
    { id: 'code', label: 'Code', icon: Code2 },
  ];

  const plans = [
    {
      name: 'Starter',
      price: 5,
      annualPrice: 4,
      period: 'per month',
      description: 'Perfect for trying out Bineric',
      popular: false,
      buttonText: 'Get Started Free',
      buttonStyle: 'border',
      monthlyTokens: '20,000 tokens/month',
      annualTokens: '140,000 tokens/year',
      monthlyMessages: '10 messages/day',
      annualMessages: '120 messages/year',
      features: [
        'Access to models from',
        'Open AI (GPT-4o, O1, O3-Mini)',
        'Anthropic (Claude 3.5 Sonnet)',
        'Bineric Lynx',
        'Meta (Llama 3.1)',
      ],
    },
    {
      name: 'Plus',
      price: 15,
      annualPrice: 12,
      period: 'per month',
      description: 'Perfect for professionals and enthusiasts',
      popular: true,
      buttonText: 'Upgrade to Plus',
      buttonStyle: 'primary',
      monthlyTokens: '80,000 tokens/month',
      annualTokens: '220,000 tokens/year',
      monthlyMessages: 'Unlimited messages',
      annualMessages: 'Unlimited messages',
      features: [
        'Access to wider selection of models',
        'Open AI (GPT-4o, O1, O3-Mini)',
        'Anthropic (Claude 3.5 Sonnet, Claude 4)',
        'DeepSeek (v3 & Reasoning R1)',
        'Higher message limits',
        'Priority access',
      ],
    },
    {
      name: 'Max',
      price: 80,
      annualPrice: 64,
      period: 'per month',
      description: 'For power users who need maximum AI capabilities',
      popular: false,
      buttonText: 'Upgrade to Max',
      buttonStyle: 'outline',
      monthlyTokens: '120,000 tokens/month',
      annualTokens: '1,400,000 tokens/year',
      monthlyMessages: 'Unlimited messages',
      annualMessages: 'Unlimited messages',
      features: [
        'Everything in Plus',
        '75 Elite model messages per day',
        '200 Premium model messages per day',
        '$75 monthly usage budget',
        'Priority access to new models',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5f5f7] overflow-hidden relative">
      {/* Background Blur */}
      <div className="absolute top-[-120px] left-[55%] w-[500px] h-[500px] bg-purple-400/20 blur-3xl rounded-full"></div>
      <div className="absolute top-[120px] right-[-120px] w-[450px] h-[450px] bg-cyan-300/30 blur-3xl rounded-full"></div>

      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-[#f5f5f7]/90 dark:bg-black/90 border-b border-gray-200 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="flex items-center justify-between h-16">
            <div
              onClick={() => router.push('/')}
              className="flex items-center gap-2 cursor-pointer">
              <img src={logo.src} alt="Logo" className="w-7 h-7" />
              <span className="text-xl font-bold">Bineric</span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8 text-[15px] font-medium">
              <Link
                href="#about"
                className="hover:text-purple-600 transition-all">
                About
              </Link>
              <Link
                href="#pricing"
                className="hover:text-purple-600 transition-all">
                Pricing
              </Link>
              <Link
                href="#platform"
                className="hover:text-purple-600 transition-all">
                Platform
              </Link>
              <Link
                href="#faq"
                className="hover:text-purple-600 transition-all">
                FAQ
              </Link>
            </nav>

            {/* Right Side */}
            <div className="flex items-center gap-3">
              <Link
                href="/signup"
                className="hidden sm:block px-5 py-2 text-sm font-medium border border-gray-300 dark:border-gray-700 rounded-xl hover:bg-gray-100 dark:hover:bg-zinc-800 transition">
                Get Started
              </Link>

              <Link
                href="/login"
                className="px-5 py-2 text-sm font-medium bg-[#0f172a] text-white rounded-xl hover:bg-black transition">
                Sign In
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden p-2">
                {menuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-6 py-6">
            <div className="flex flex-col gap-6 text-lg">
              <Link href="#about" onClick={() => setMenuOpen(false)}>
                About
              </Link>
              <Link href="#pricing" onClick={() => setMenuOpen(false)}>
                Pricing
              </Link>
              <Link href="#platform" onClick={() => setMenuOpen(false)}>
                Platform
              </Link>
              <Link href="#faq" onClick={() => setMenuOpen(false)}>
                FAQ
              </Link>
              <Link
                href="/login"
                className="bg-purple-600 text-white py-3 rounded-2xl text-center mt-4">
                Sign In
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-5 md:px-8 pt-24 pb-20 lg:pb-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="pt-8 lg:pt-12 ml-11">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              European AI,{' '}
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                plus the
              </span>{' '}
              world&apos;s leading models.
            </h1>

            <p className="mt-6 text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-xl">
              Access Bineric Lynx (our flagship EU model) alongside GPT, Claude,
              Gemini and 30+ others through chat, API, or developer tools.
            </p>

            {/* Announcement Box */}
            <div className="mt-8 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 rounded-2xl p-5 flex items-center gap-4 hover:shadow-xl transition-all cursor-pointer">
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 animate-pulse flex-shrink-0"></div>
              <div>
                <p className="font-semibold text-lg">
                  Just released: Bineric Lynx 30B
                </p>
                <p className="text-gray-500 text-[15px]">
                  our flagship European language model
                </p>
              </div>
              <ArrowRight className="ml-auto text-gray-400" />
            </div>
          </div>

          {/* Right Side - 3D Shapes */}
          <div
            ref={shapesRef}
            className="relative h-[380px] sm:h-[460px] lg:h-[520px] flex items-center justify-center mt-10 lg:mt-0">
            <div
              className="floating-shape absolute w-[260px] sm:w-[300px] lg:w-[340px] h-[260px] sm:h-[300px] lg:h-[340px] bg-gradient-to-br from-purple-500 to-indigo-600 rounded-[40px] rotate-[12deg] shadow-2xl"
              style={{ zIndex: 3 }}></div>

            <div
              className="floating-shape absolute w-[200px] sm:w-[240px] lg:w-[280px] h-[200px] sm:h-[240px] lg:h-[280px] bg-gradient-to-br from-cyan-400 to-sky-500 rounded-[40px] -rotate-[15deg] shadow-2xl"
              style={{ zIndex: 2, transform: 'translate(60px, 30px)' }}></div>

            <div
              className="floating-shape absolute w-[160px] sm:w-[200px] lg:w-[240px] h-[160px] sm:h-[200px] lg:h-[240px] bg-gradient-to-br from-violet-400 to-purple-400 rounded-[40px] rotate-[25deg] shadow-2xl"
              style={{ zIndex: 1, transform: 'translate(100px, 80px)' }}></div>
          </div>
        </div>
      </main>

      <section className="py-24 -mt-36">
        <div className="max-w-4xl mx-auto px-6">
          {/* Tabs */}
          <div className="flex justify-center mb-8">
            <div className="flex gap-8">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() =>
                      setActiveTab(tab.id as 'chat' | 'api' | 'code')
                    }
                    className={`flex items-center gap-3 pb-4 text-lg font-medium transition-all relative ${
                      activeTab === tab.id
                        ? 'text-purple-600'
                        : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
                    }`}>
                    <Icon size={24} />
                    {tab.label}
                    {activeTab === tab.id && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-600 rounded" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Chat Box */}
          <div className="bg-white dark:bg-zinc-900 border border-purple-200 dark:border-purple-900/30 rounded-3xl p-8">
            {/* Input Area */}
            <div className="relative">
              <div className="bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-2xl p-6 min-h-[180px] flex flex-col">
                {activeTab === 'chat' && (
                  <p className="text-xl text-gray-700 dark:text-gray-300">
                    Ask Bineric to summarize this document
                  </p>
                )}

                {activeTab === 'api' && (
                  <div className="font-mono text-sm text-gray-700 dark:text-gray-300">
                    <span className="text-purple-500">POST</span>{' '}
                    /v1/chat/completions
                    <br />
                    <span className="text-emerald-500">
                      Authorization:
                    </span>{' '}
                    Bearer YOUR_API_KEY
                  </div>
                )}

                {activeTab === 'code' && (
                  <div className="font-mono text-sm text-gray-700 dark:text-gray-300 bg-zinc-950 p-4 rounded-xl">
                    {`const response = await bineric.chat.completions.create({\n`}
                    {`  model: "bineric-lynx",\n`}
                    {`  messages: [{ role: "user", content: "Summarize this..." }]\n`}
                    {`});`}
                  </div>
                )}

                {/* Tools Bar */}
                <div className="mt-auto flex items-center gap-3 pt-6 border-t border-gray-100 dark:border-zinc-700">
                  <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 dark:border-zinc-700 hover:bg-gray-50 dark:hover:bg-zinc-800 transition">
                    <Plus size={20} />
                    <span className="text-sm font-medium">Tools</span>
                  </button>
                </div>
              </div>

              {/* Send Button */}
              <button className="absolute bottom-6 right-6 w-12 h-12 bg-purple-600 hover:bg-purple-700 text-white rounded-full flex items-center justify-center transition-all hover:scale-110">
                <Send size={24} />
              </button>
            </div>
          </div>

          {/* Start Chatting Button */}
          <div className="flex justify-center mt-10">
            <button
              onClick={() => router.push('/login')}
              className="flex items-center gap-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-10 py-4 rounded-2xl text-lg font-semibold hover:scale-105 transition-all shadow-lg shadow-purple-500/30">
              Start Chatting Free
              <ArrowRight size={24} />
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="max-w-7xl mx-auto px-5 md:px-8 py-20 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <p className="text-purple-600 font-semibold">ABOUT PLATFORM</p>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight mt-3">
              Powerful AI tools for modern developers.
            </h2>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400">
              Build AI powered applications with advanced APIs, real-time
              responses, scalable infrastructure and modern developer tools.
            </p>

            <div className="mt-8 grid sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800">
                <h3 className="font-semibold text-xl">Fast API</h3>
                <p className="mt-3 text-gray-500">
                  High speed AI responses for production apps.
                </p>
              </div>
              <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800">
                <h3 className="font-semibold text-xl">Secure</h3>
                <p className="mt-3 text-gray-500">
                  Secure infrastructure with modern authentication.
                </p>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="w-full max-w-md h-[380px] rounded-[40px] bg-gradient-to-br from-purple-500 to-blue-500 opacity-75"></div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 text-xl text-gray-600 dark:text-gray-400">
            Choose the plan that matches your needs. Scale as you grow.
          </p>

          {/* Badge */}
          <div className="mt-6 inline-flex items-center bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 rounded-full px-6 py-2 text-sm">
            Same price as ChatGPT Plus. Thirty times the models.
          </div>
        </div>

        {/* Toggle */}
        <div className="flex justify-center mb-12">
          <div className="bg-gray-100 dark:bg-zinc-800 rounded-2xl p-1 flex items-center">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-6 py-2 rounded-xl cursor-pointer text-sm font-medium transition-all ${!isAnnual ? 'bg-white dark:bg-zinc-900 shadow' : 'text-gray-500'}`}>
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-6 py-2 rounded-xl text-sm cursor-pointer font-medium transition-all flex items-center gap-2 ${isAnnual ? 'bg-white dark:bg-zinc-900 shadow' : 'text-gray-500'}`}>
              Annual
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-white dark:bg-zinc-900 border rounded-3xl p-8 transition-all duration-300 hover:scale-105 ${
                plan.popular
                  ? 'border-purple-500 shadow-2xl shadow-purple-500/20 scale-105'
                  : 'border-gray-200 dark:border-zinc-800'
              }`}>
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm font-medium px-6 py-1 rounded-full flex items-center gap-1">
                  <Star size={16} /> MOST POPULAR
                </div>
              )}

              {/* {plan.highlight && (
              <div className="text-green-600 text-sm font-semibold mb-4">
                {plan.highlight}
              </div>
            )} */}

              <h3 className="text-3xl font-bold">{plan.name}</h3>
              <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">
                {plan.description}
              </p>
              {/* Token & Usage Info */}
              <div className="mt-6 space-y-1 text-sm">
                <div>
                  <span className="font-semibold text-purple-600">
                    {isAnnual ? plan.annualTokens : plan.monthlyTokens}
                  </span>
                </div>
                <div>
                  <span className="font-semibold text-purple-600">
                    {isAnnual ? plan.annualMessages : plan.monthlyMessages}
                  </span>
                </div>
              </div>

              <div className="mt-8 mb-8">
                <span className="text-6xl font-bold">
                  ${isAnnual ? Math.floor(plan.price * 2) : plan.price}
                </span>
                <span className="text-gray-500">
                  /{isAnnual ? 'year' : 'month'}
                </span>
              </div>

              <button
                onClick={() => router.push('signup')}
                className={`w-full py-4 rounded-2xl cursor-pointer font-semibold text-lg transition-all ${
                  plan.buttonStyle === 'primary'
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:scale-105'
                    : plan.buttonStyle === 'outline'
                      ? 'border-2 border-purple-600 text-purple-600 hover:bg-purple-50 dark:hover:bg-zinc-800'
                      : 'bg-gray-900 dark:bg-white dark:text-black text-white hover:bg-gray-800'
                }`}>
                {plan.buttonText}
              </button>

              <ul className="mt-10 space-y-4">
                {plan.features.map((feature, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                    <Check
                      size={20}
                      className="text-green-500 mt-0.5 flex-shrink-0"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-12">
          All plans include API access • Cancel anytime • No hidden fees
        </p>
      </section>

      <section
        id="platform"
        className="py-24 bg-gradient-to-b from-white to-gray-50 dark:from-zinc-950 dark:to-zinc-900">
        <div className="max-w-6xl mx-auto px-6">
          {/* Heading */}
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold tracking-tight">
              One platform.{' '}
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Three ways to use it.
              </span>
            </h2>
            <p className="mt-4 text-xl text-gray-600 dark:text-gray-400">
              Powered by Bineric Lynx and 30+ leading models
            </p>
          </div>

          {/* Main Content Card */}
          <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-3xl p-10 md:p-12 shadow-xl">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Left Side - Bineric Lynx Info */}
              <div>
                <div className="inline-flex items-center gap-2 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
                  <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
                  New — just launched
                </div>

                <h3 className="text-4xl font-bold mb-4">Bineric Lynx</h3>

                <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                  Our European language model. Fine-tuned on Norwegian, Swedish,
                  Danish, Finnish and more. Built on Qwen 30B. EU-hosted and
                  GDPR-ready from day one.
                </p>

                <button className="mt-8 flex items-center gap-3 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 hover:scale-105">
                  Explore Lynx
                  <ArrowRight size={24} />
                </button>
              </div>

              {/* Right Side - Feature Cards */}
              <div className="grid grid-cols-2 gap-4">
                {/* Norwegian */}
                <div className="bg-gray-50 dark:bg-zinc-800/50 border border-gray-100 dark:border-zinc-700 rounded-2xl p-6 hover:shadow-md transition-all">
                  <p className="font-semibold text-lg">Norwegian</p>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                    Bokmål & Nynorsk
                  </p>
                </div>

                {/* Swedish */}
                <div className="bg-gray-50 dark:bg-zinc-800/50 border border-gray-100 dark:border-zinc-700 rounded-2xl p-6 hover:shadow-md transition-all">
                  <p className="font-semibold text-lg">Swedish</p>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                    Svenska
                  </p>
                </div>

                {/* Danish */}
                <div className="bg-gray-50 dark:bg-zinc-800/50 border border-gray-100 dark:border-zinc-700 rounded-2xl p-6 hover:shadow-md transition-all">
                  <p className="font-semibold text-lg">Danish</p>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                    Dansk
                  </p>
                </div>

                {/* Finnish */}
                <div className="bg-gray-50 dark:bg-zinc-800/50 border border-gray-100 dark:border-zinc-700 rounded-2xl p-6 hover:shadow-md transition-all">
                  <p className="font-semibold text-lg">Finnish</p>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                    Suomi
                  </p>
                </div>

                {/* EU-hosted */}
                <div className="bg-gray-50 dark:bg-zinc-800/50 border border-gray-100 dark:border-zinc-700 rounded-2xl p-6 hover:shadow-md transition-all">
                  <p className="font-semibold text-lg">EU-hosted</p>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                    Data stays in Europe
                  </p>
                </div>

                {/* Qwen 30B */}
                <div className="bg-gray-50 dark:bg-zinc-800/50 border border-gray-100 dark:border-zinc-700 rounded-2xl p-6 hover:shadow-md transition-all">
                  <p className="font-semibold text-lg">Qwen 30B</p>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                    Fine-tuned base
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-5xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <p className="text-purple-600 dark:text-purple-400 font-semibold tracking-widest text-sm">
            COMMON QUESTIONS
          </p>
          <h2 className="text-5xl md:text-6xl font-bold mt-3 bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
            Common questions
          </h2>
          <p className="mt-4 text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Everything you need to know about Bineric and Bineric Lynx
          </p>
        </div>

        <div className="space-y-4 max-w-4xl mx-auto">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-3xl overflow-hidden transition-all duration-300">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-8 py-6 text-left flex items-center justify-between transition-colors">
                <h3 className="text-xl font-semibold text-left pr-6">
                  {faq.q}
                </h3>
                {openIndex === index ? (
                  <ChevronUp className="w-6 h-6 text-purple-600 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-6 h-6 text-gray-400 flex-shrink-0" />
                )}
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96 pb-6' : 'max-h-0'
                }`}>
                <p className="px-8 text-gray-600 dark:text-gray-400 text-[17px] leading-relaxed">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-10">
          Still have questions?{' '}
          <span className="text-purple-600 hover:underline cursor-pointer">
            Contact us
          </span>
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-[#f5f5f7] border-t border-gray-200 pt-12 pb-8 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 cursor-pointer">
                <img src={logo.src} alt="Logo" className="w-7 h-7" />
              </div>
              <p className="text-gray-600 mt-2 text-sm">
                All the AI. None of the compromise.
              </p>

              <div className="flex gap-4 mt-6 text-gray-600">
                <Link href="#" className="hover:text-black transition-colors">
                  <FaXTwitter size={20} />
                </Link>
                <Link href="#" className="hover:text-black transition-colors">
                  <FaLinkedin size={20} />
                </Link>
                <Link href="#" className="hover:text-black transition-colors">
                  <FaInstagram size={20} />
                </Link>
                <Link href="#" className="hover:text-black transition-colors">
                  <FaFacebookF size={20} />
                </Link>
              </div>
            </div>

            {/* Product */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Product</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li>
                  <Link href="#" className="hover:text-black transition-colors">
                    Chat
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-black transition-colors">
                    Agents
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-black transition-colors">
                    API
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-black transition-colors">
                    CLI
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Company</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li>
                  <Link href="#" className="hover:text-black transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-black transition-colors">
                    NorskGPT
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-black transition-colors">
                    Bineric Lynx
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-black transition-colors">
                    News
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-black transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Privacy and Terms */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">
                Privacy and Terms
              </h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li>
                  <Link href="#" className="hover:text-black transition-colors">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-black transition-colors">
                    Terms
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-black transition-colors">
                    Cookies
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-black transition-colors">
                    Cookie Preferences
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col md:flex-row items-center justify-center gap-4">
            <p className="text-sm text-gray-500">
              © 2026 Bineric AI (a Norwegian company)
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

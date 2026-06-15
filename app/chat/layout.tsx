'use client';

import { useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { useRouter, usePathname } from 'next/navigation';
import { IoIosAddCircleOutline } from 'react-icons/io';
import { RiSearch2Line, RiRobot2Line } from 'react-icons/ri';
import { PiBrainBold } from 'react-icons/pi';
import { FiFolderPlus } from 'react-icons/fi';
import { IoLogOutOutline } from 'react-icons/io5';
import { MessageSquare, X, Code2 } from 'lucide-react';
import { HiMenu } from 'react-icons/hi';
import logo from '../../assest/logo.webp';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

interface ChatHistory {
  _id: string;
  firstMessage: string;
  createdAt: string;
  messageCount: number;
}

export default function ChatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [chatHistory, setChatHistory] = useState<ChatHistory[]>([]);
  const [user, setUser] = useState<any>(null);
  const [tokenBalance, setTokenBalance] = useState<number | null>(null); // ✅ token balance
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const router = useRouter();
  const pathname = usePathname();

  const layoutChatId = pathname.includes('/chat/')
    ? pathname.split('/chat/')[1]
    : '';

  const handleCreateNewChat = () => {
    const id = uuidv4();
    localStorage.setItem('currentChatId', id);
    router.push(`/chat/${id}`);
    setIsMobileMenuOpen(false);
  };

  const handleSelectChat = (id: string) => {
    localStorage.setItem('currentChatId', id);
    router.push(`/chat/${id}`);
    setIsMobileMenuOpen(false);
  };

  // ✅ Chat history fetch
  const fetchChatHistory = async (token: string) => {
    try {
      const res = await fetch(`${API}/api/chat/chats`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (Array.isArray(data)) setChatHistory(data);
    } catch {
      setChatHistory([]);
    }
  };

  // ✅ Token balance fetch
  const fetchTokenBalance = async (token: string) => {
    try {
      const res = await fetch(`${API}/api/payment/my-status`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setTokenBalance(data.tokenBalance?.tokens ?? null);
      }
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (!token) {
      router.push('/login');
      return;
    }

    if (userData) {
      try {
        setUser(JSON.parse(userData));
      } catch {}
    }

    fetchChatHistory(token);
    fetchTokenBalance(token);

    // ✅ Har 5 sec mein refresh
    const interval = setInterval(() => {
      fetchChatHistory(token);
      fetchTokenBalance(token);
    }, 5000);

    return () => clearInterval(interval);
  }, [router]);

  return (
    <div className="h-screen flex overflow-hidden">
      {/* ── SIDEBAR ──────────────────────────────────── */}
      <div
        className={`fixed md:static inset-y-0 left-0 z-50 w-64 bg-[#f8f8f8] rounded-r-3xl border-gray-200 flex flex-col h-full shadow-xl md:shadow-sm transition-transform duration-300 ${
          isMobileMenuOpen
            ? 'translate-x-0'
            : '-translate-x-full md:translate-x-0'
        }`}>
        {/* Logo */}
        <div className="p-6 flex items-center justify-between">
          <div
            onClick={() => {
              router.push('/chat');
              setIsMobileMenuOpen(false);
            }}
            className="flex items-center gap-3 cursor-pointer">
            <img src={logo.src} alt="Logo" className="w-6 h-6 ml-2" />
          </div>
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="md:hidden">
            <X size={28} />
          </button>
        </div>

        {/* New Chat */}
        <div className="px-4 mb-1">
          <button
            onClick={handleCreateNewChat}
            className="w-full flex items-center gap-3 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-2xl transition-all font-semibold text-[13px] cursor-pointer">
            <IoIosAddCircleOutline size={20} />
            New Chat
          </button>
        </div>

        {/* Menu Items */}
        <div className="px-4 space-y-0.5">
          <div className="flex items-center gap-3 px-4 py-2 text-gray-500 hover:bg-gray-100 rounded-2xl cursor-pointer text-[13px]">
            <RiSearch2Line size={20} /> Search chats
          </div>
          <div className="flex items-center gap-3 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-2xl font-semibold text-[13px] cursor-pointer">
            <RiRobot2Line size={20} /> Agents
          </div>
          <div className="flex items-center gap-3 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-2xl font-semibold text-[13px] cursor-pointer">
            <PiBrainBold size={20} /> AI Models
          </div>
          <div className="flex items-center gap-3 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-2xl font-semibold text-[13px] cursor-pointer">
            <Code2 size={20} /> Developer API
          </div>
        </div>

        {/* ✅ Token Balance */}
        {tokenBalance !== null && (
          <div className="mx-4 mt-3 bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-100 rounded-2xl px-4 py-3">
            <p className="text-xs text-gray-500 mb-1">Available Tokens</p>
            <p className="text-lg font-bold text-purple-700">
              {tokenBalance.toLocaleString()}
            </p>
            {tokenBalance < 1000 && (
              <button
                onClick={() => router.push('/pricing')}
                className="mt-2 w-full text-xs bg-purple-600 text-white py-1.5 rounded-xl hover:bg-purple-700 transition-colors">
                Buy More Tokens
              </button>
            )}
          </div>
        )}

        {/* Chat History */}
        <div className="flex-1 overflow-hidden mt-4 flex flex-col">
          <div className="px-4 overflow-y-auto flex-1 scrollbar-hide">
            <div className="mb-6">
              <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 px-1">
                PROJECTS
              </div>
              <div className="flex items-center gap-3 px-4 py-2.5 text-gray-700 hover:bg-gray-100 rounded-2xl cursor-pointer text-[13px]">
                <FiFolderPlus size={18} /> New Project
              </div>
            </div>

            <div>
              <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 px-1 -mt-3">
                RECENT
              </div>
              {chatHistory.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <MessageSquare size={32} className="text-gray-400 mb-3" />
                  <p className="text-gray-600 text-sm">No conversations yet</p>
                  <p className="text-gray-400 text-xs mt-1">Start a new chat</p>
                </div>
              ) : (
                <div className="space-y-1">
                  {chatHistory.map((chat) => (
                    <div
                      key={chat._id}
                      onClick={() => handleSelectChat(chat._id)}
                      className={`py-1 px-4 rounded-2xl cursor-pointer hover:bg-gray-200 text-sm transition-all ${
                        layoutChatId === chat._id
                          ? 'bg-gray-200 font-medium'
                          : ''
                      }`}>
                      <div className="line-clamp-2 text-gray-700">
                        {chat.firstMessage}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* User Section */}
        <div className="p-4 border-gray-200 mt-auto">
          {user ? (
            <div className="flex items-center gap-3 bg-gray-100 rounded-2xl p-3">
              <div className="w-9 h-9 bg-violet-600 text-white rounded-2xl flex items-center justify-center font-bold text-sm">
                {user?.username?.charAt(0)?.toUpperCase() || 'U'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate">{user.username}</p>
                <p className="text-xs text-gray-500 truncate">{user.email}</p>
              </div>
              <IoLogOutOutline
                size={22}
                className="cursor-pointer text-gray-500 hover:text-red-500 transition-colors flex-shrink-0"
                onClick={() => {
                  localStorage.clear();
                  router.push('/login');
                }}
              />
            </div>
          ) : (
            <div className="space-y-2">
              <button
                onClick={() => router.push('/login')}
                className="w-full py-3 border rounded-2xl text-sm">
                Login
              </button>
              <button
                onClick={() => router.push('/signup')}
                className="w-full py-3 bg-gray-900 text-white rounded-2xl text-sm">
                Sign up
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ── MAIN CONTENT ─────────────────────────────── */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        <div className="md:hidden bg-white border-b px-4 py-3 flex items-center gap-3 z-40">
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="text-gray-700">
            <HiMenu size={28} />
          </button>
          <div className="flex items-center gap-2">
            <img src={logo.src} alt="Logo" className="w-6 h-6" />
            <span className="font-bold text-sm">Bineric</span>
          </div>
        </div>
        <div className="flex-1 overflow-hidden relative">{children}</div>
      </div>
    </div>
  );
}

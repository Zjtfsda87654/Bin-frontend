'use client';

import { LuPaintbrush } from 'react-icons/lu';
import { CiWifiOn, CiGlobe } from 'react-icons/ci';
import { FaAngleDown } from 'react-icons/fa';
import { BsThreeDots } from 'react-icons/bs';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CiLocationArrow1 } from 'react-icons/ci';
import { LuPlus } from 'react-icons/lu';
import { FaUserFriends } from 'react-icons/fa';
import { v4 as uuidv4 } from 'uuid';

export default function ChatHomePage() {
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (!token || !userData) {
      router.push('/login');
      return;
    }
    try {
      setUser(JSON.parse(userData));
    } catch (e) {
      router.push('/login');
    } finally {
      setIsLoading(false);
    }
  }, [router]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setSelectedFiles((prev) => [...prev, ...files]);
    e.target.value = '';
  };

  const removeFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const sendMessage = async () => {
    if (!message && selectedFiles.length === 0) return;

    setIsSending(true);
    const newChatId = uuidv4();
    localStorage.setItem('pendingMessage', message);
    localStorage.setItem('currentChatId', newChatId);

    if (selectedFiles.length > 0) {
      localStorage.setItem('pendingMessage', message || 'Files attached');
    }
    router.push(`/chat/${newChatId}`);
  };

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-white">
        <div className="w-10 h-10 border-4 border-gray-300 border-t-violet-600 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Navbar */}
      <nav className="bg-white sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-medium">Bineric</h1>
          <div className="flex items-center gap-4">
            <BsThreeDots size={18} className="text-gray-600" />
            <div className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-gray-700 cursor-pointer">
              <CiGlobe size={20} />
              <span>EN</span>
            </div>
            <button
              onClick={() => router.push('/pricing')}
              className="hidden cursor-pointer sm:block bg-black text-white px-5 py-2.5 rounded-2xl text-sm font-medium hover:scale-105 transition-all">
              Buy Plans
            </button>
          </div>
        </div>
      </nav>

      {/* Main Area */}
      <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full px-4 py-6 mt-8 overflow-hidden">
        <div className="mb-8 ml-8 text-left">
          <h1 className="text-2xl font-medium">One Place.</h1>
          <p className="text-gray-600 mt-2">
            Every leading AI model. One Subscription. Unlimited Access.
          </p>
        </div>

        {/* Input Area */}
        <div className="sticky bottom-0 bg-white pt-2 pb-5">
          {selectedFiles.length > 0 && (
            <div className="mb-4 flex flex-wrap gap-3">
              {selectedFiles.map((file, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 bg-gray-100 rounded-2xl px-4 py-3">
                  <span className="text-sm">
                    {file.type.startsWith('image/') ? '[img]' : '[doc]'}
                  </span>
                  <div className="text-sm truncate max-w-[180px]">
                    {file.name}
                  </div>
                  <button
                    onClick={() => removeFile(i)}
                    className="text-red-500 font-bold">
                    x
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="flex items-center justify-center gap-2 w-[880px] p-3 bg-white rounded-3xl border border-gray-300 shadow-lg">
            <label className="flex items-center justify-center w-10 h-10 text-gray-500 hover:text-gray-700 rounded-xl cursor-pointer transition-all">
              <input
                type="file"
                multiple
                onChange={handleFileSelect}
                className="hidden"
              />
              <LuPlus size={20} />
            </label>

            <textarea
              className="flex-1 bg-transparent outline-none max-h-32 -ml-3 px-2 resize-none"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              placeholder="Ask anything..."
              disabled={isSending}
              rows={1}
            />

            <button
              onClick={sendMessage}
              disabled={isSending || (!message && selectedFiles.length === 0)}
              className="w-8 h-8 mr-2 bg-black text-white rounded-full flex items-center justify-center disabled:bg-gray-300 transition-all">
              {isSending ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <CiLocationArrow1 size={20} />
              )}
            </button>
          </div>

          {/* Quick Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <button className="flex items-center text-gray-600 gap-2 bg-white border border-gray-300 px-4 py-2 rounded-2xl text-sm hover:shadow">
              <LuPaintbrush size={16} /> Create Images
            </button>
            <button className="flex items-center text-gray-600 gap-2 bg-white border border-gray-300 px-4 py-2 rounded-2xl text-sm hover:shadow">
              <CiWifiOn size={16} /> Latest News
            </button>
            <button className="flex items-center text-gray-600 gap-2 bg-white border border-gray-300 px-4 py-2 rounded-2xl text-sm hover:shadow">
              <FaUserFriends size={16} /> Personas <FaAngleDown size={12} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useEffect, useState, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import { BsThreeDots } from 'react-icons/bs';
import { CiGlobe } from 'react-icons/ci';
import { CiLocationArrow1 } from 'react-icons/ci';
import remarkGfm from 'remark-gfm';
import { LuPlus } from 'react-icons/lu';

export default function ChatPage() {
  const { chatId } = useParams();
  const router = useRouter();
  const [message, setMessage] = useState('');
  const [chat, setChat] = useState<any[]>([]);
  const [isSending, setIsSending] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const hasSentPending = useRef(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (!token || !userData) {
      router.push('/login');
      return;
    }

    try {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
    } catch (error) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      router.push('/login');
      return;
    }

    setIsLoading(false);
  }, [router]);

  useEffect(() => {
    if (chatId && user) {
      fetch(`http://localhost:5000/api/chat/messages?chatId=${chatId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      })
        .then((res) => {
          if (!res.ok) throw new Error('Failed to fetch messages');
          return res.json();
        })
        .then((data) => {
          setChat(Array.isArray(data) ? data : []);
        })
        .catch(() => setChat([]));
    }
  }, [chatId, user]);

  useEffect(() => {
    if (!user || !chatId || hasSentPending.current || isLoading) return;

    const pendingMessage = localStorage.getItem('pendingMessage');
    if (pendingMessage && pendingMessage.trim()) {
      hasSentPending.current = true; // dobara nahi bhejega
      localStorage.removeItem('pendingMessage'); // clear karo
      // Thoda delay do taake component fully mount ho jaye
      setTimeout(() => {
        sendMessage(pendingMessage);
      }, 300);
    }
  }, [user, chatId, isLoading]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chat]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setSelectedFiles((prev) => [...prev, ...files]);
    e.target.value = '';
  };

  const removeFile = (index: number) => {
    if (!isSending) {
      setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
    }
  };

  const sendMessage = async (messageToSend?: string) => {
    const msgToSend = messageToSend || message;

    if ((!msgToSend.trim() && selectedFiles.length === 0) || !chatId) {
      return;
    }

    setIsSending(true);

    const formData = new FormData();
    formData.append('message', msgToSend);
    formData.append('chatId', chatId as string);

    selectedFiles.forEach((file) => {
      formData.append('files', file);
    });

    let messageContent = msgToSend;

    if (selectedFiles.length > 0) {
      const fileNames = selectedFiles.map((f) => f.name).join(', ');
      messageContent += `\n\nAttached files: ${fileNames}`;
    }

    const userMsg = {
      role: 'user',
      content: messageContent,
      files: selectedFiles.map((file) => ({
        name: file.name,
        size: file.size,
        type: file.type,
      })),
    };

    setChat((prev) => [...prev, userMsg]);

    setMessage('');
    setSelectedFiles([]);

    try {
      const token = localStorage.getItem('token');

      console.log('Token:', token);
      console.log('Chat ID:', chatId);

      const res = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      console.log('Response Status:', res.status);

      let data;

      try {
        data = await res.json();
      } catch (jsonError) {
        console.error('JSON Parse Error:', jsonError);

        throw new Error(`Server returned invalid JSON. Status: ${res.status}`);
      }

      console.log('Backend Response:', data);

      if (!res.ok) {
        throw new Error(
          data?.error || data?.message || `Server Error (${res.status})`,
        );
      }

      setChat((prev) => [
        ...prev,
        {
          role: 'bot',
          content: data.reply || 'No response received',
        },
      ]);

      if (typeof data.remainingTokens !== 'undefined') {
        const oldUser = JSON.parse(localStorage.getItem('user') || '{}');

        const updatedUser = {
          ...oldUser,
          tokens: data.remainingTokens,
        };

        localStorage.setItem('user', JSON.stringify(updatedUser));
      }

      localStorage.setItem('chatHistoryRefresh', Date.now().toString());
    } catch (error: any) {
      console.error('Error sending message:', error);

      setChat((prev) => [
        ...prev,
        {
          role: 'bot',
          content:
            error?.message ||
            'Sorry, I encountered an error. Please try again.',
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center bg-white">
        <div className="w-10 h-10 border-4 border-gray-300 border-t-violet-600 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full bg-white relative overflow-hidden">
      {/* Navbar */}
      <nav className="bg-white sticky top-0 z-40 border-gray-100">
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
              className="hidden sm:block cursor-pointer bg-black text-white px-5 py-2.5 rounded-2xl text-sm font-medium hover:scale-105 transition-all">
              Buy Plans
            </button>
          </div>
        </div>
      </nav>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 relative z-10 scrollbar-hide">
        {chat.length === 0 && !isSending && (
          <div className="flex items-center justify-center h-full">
            <div className="text-center text-gray-400">
              <p className="text-lg font-medium">Start a conversation</p>
              <p className="text-sm mt-1">Type a message below to begin</p>
            </div>
          </div>
        )}

        {chat.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} group`}>
            <div className={`max-w-xl ml-20 mt-4 md:max-w-2xl lg:max-w-3xl`}>
              <div
                className={`flex items-start gap-3 ${
                  msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'
                }`}>
                {/* <div
                  className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold shadow-lg ${
                    msg.role === 'user'
                      ? 'bg-gray-500 text-white ml-3'
                      : 'bg-gray-500 text-white mr-3'
                  }`}>
                  {msg.role === 'user'
                    ? user?.username?.charAt(0)?.toUpperCase() || 'U'
                    : 'AI'}
                </div> */}

                <div
                  className={`flex-1 ${
                    msg.role === 'user'
                      ? ' bg-gray-200 backdrop-blur-sm mr-28 rounded-2xl px-4 py-3 mb-5'
                      : ' px-4 py-3 ml-5'
                  }`}>
                  {msg.role === 'user' ? (
                    <p className="text-gray-800 text-sm leading-relaxed">
                      {msg.content}
                    </p>
                  ) : (
                    <div className="prose prose-sm max-w-3xl">
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={{
                          h1: ({ children }) => (
                            <h1 className="text-lg font-bold text-gray-900 mb-3">
                              {children}
                            </h1>
                          ),
                          h2: ({ children }) => (
                            <h2 className="text-base font-semibold text-gray-800 mb-3">
                              {children}
                            </h2>
                          ),
                          h3: ({ children }) => (
                            <h3 className="text-sm font-medium text-gray-700 mb-2">
                              {children}
                            </h3>
                          ),
                          p: ({ children }) => (
                            <p className="text-gray-700 text-sm mb-3 leading-relaxed">
                              {children}
                            </p>
                          ),
                          code: ({
                            node,
                            className,
                            children,
                            ...props
                          }: any) => {
                            const isBlock = String(children).includes('\n');
                            return isBlock ? (
                              <div className="my-3">
                                <div className="bg-gray-900 border border-gray-700 rounded-xl overflow-hidden">
                                  <div className="bg-gray-800 px-3 py-2 border-b border-gray-700">
                                    <span className="text-xs text-gray-400 font-mono uppercase tracking-wider">
                                      Code
                                    </span>
                                  </div>
                                  <pre className="p-3 overflow-x-auto">
                                    <code
                                      className="text-green-400 text-sm font-mono"
                                      {...props}>
                                      {children}
                                    </code>
                                  </pre>
                                </div>
                              </div>
                            ) : (
                              <code
                                className="bg-gray-200 text-purple-700 px-2 py-0.5 rounded text-sm font-mono"
                                {...props}>
                                {children}
                              </code>
                            );
                          },
                          pre: ({ children }) => (
                            <div className="my-3">{children}</div>
                          ),
                          ul: ({ children }) => (
                            <ul className="list-disc list-inside text-gray-700 mb-3 text-sm space-y-1">
                              {children}
                            </ul>
                          ),
                          ol: ({ children }) => (
                            <ol className="list-decimal list-inside text-gray-700 mb-3 text-sm space-y-1">
                              {children}
                            </ol>
                          ),
                          li: ({ children }) => (
                            <li className="text-gray-700 text-sm leading-relaxed">
                              {children}
                            </li>
                          ),
                          blockquote: ({ children }) => (
                            <blockquote className="border-l-2 border-blue-400 pl-4 py-1 my-3 bg-blue-50 rounded-r-lg text-gray-600 italic text-sm">
                              {children}
                            </blockquote>
                          ),
                          strong: ({ children }) => (
                            <strong className="text-gray-900 font-semibold">
                              {children}
                            </strong>
                          ),
                          a: ({ children, href }) => (
                            <a
                              href={href}
                              className="text-blue-600 hover:text-blue-500 underline text-sm"
                              target="_blank"
                              rel="noopener noreferrer">
                              {children}
                            </a>
                          ),
                        }}>
                        {msg.content}
                      </ReactMarkdown>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Sending indicator */}
        {isSending && (
          <div className="flex justify-start">
            <div className="flex items-center gap-3">
              <div className="bg-gray-100 border border-gray-200 rounded-2xl px-4 py-3">
                <div className="flex gap-1 items-center">
                  <div
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: '0ms' }}
                  />
                  <div
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: '150ms' }}
                  />
                  <div
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: '300ms' }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-6 border-gray-100 flex-shrink-0 relative z-10">
        <div className="max-w-2xl w-full lg:max-w-3xl mx-auto">
          {selectedFiles.length > 0 && (
            <div className="mb-3 bg-gray-50 rounded-2xl p-4 border border-gray-200">
              <div className="flex flex-wrap gap-3">
                {selectedFiles.map((file, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 bg-white px-4 py-3 rounded-xl border border-gray-200 shadow-sm max-w-xs">
                    {file.type.startsWith('image/') ? (
                      <img
                        src={URL.createObjectURL(file)}
                        alt={file.name}
                        className="w-10 h-10 object-cover rounded-lg flex-shrink-0"
                      />
                    ) : (
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold text-gray-500">
                        {file.type.includes('pdf') ? 'PDF' : 'DOC'}
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-gray-800 text-sm font-medium truncate">
                        {file.name}
                      </p>
                      <p className="text-gray-400 text-xs">
                        {(file.size / 1024).toFixed(1)} KB
                      </p>
                    </div>
                    <button
                      onClick={() => removeFile(index)}
                      disabled={isSending}
                      className="text-red-400 hover:text-red-500 p-1 rounded-lg hover:bg-red-50 transition-all">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex -ml-9 items-center justify-center gap-2 w-[880px] p-3 bg-white rounded-3xl border border-gray-300 shadow-lg">
            <label className="flex items-center justify-center w-10 h-10 text-gray-500 hover:text-gray-700 rounded-xl cursor-pointer transition-all">
              <LuPlus size={20} />
              <input
                type="file"
                multiple
                onChange={handleFileSelect}
                className="hidden"
                accept="image/*,.pdf,.doc,.txt,.csv"
              />
            </label>

            <textarea
              className="flex-1 bg-transparent outline-none text-gray-800 placeholder-gray-400 resize-none overflow-y-auto scrollbar-hide py-2"
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                const el = e.target;
                el.style.height = 'auto';
                el.style.height = Math.min(el.scrollHeight, 120) + 'px';
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey && !isSending) {
                  e.preventDefault();
                  const currentMessage = message;
                  setMessage('');
                  sendMessage(currentMessage);
                }
              }}
              placeholder={
                selectedFiles.length > 0
                  ? 'Add a message...'
                  : 'Type your message...'
              }
              disabled={isSending}
              rows={1}
              style={{ minHeight: '24px', maxHeight: '120px' }}
            />

            <button
              onClick={() => {
                const currentMessage = message;
                setMessage('');
                sendMessage(currentMessage);
              }}
              disabled={isSending || (!message && selectedFiles.length === 0)}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 flex-shrink-0 ${
                isSending || (!message && selectedFiles.length === 0)
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-black text-white hover:scale-105 hover:shadow-md cursor-pointer'
              }`}>
              {isSending ? (
                <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
              ) : (
                <CiLocationArrow1 size={20} />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

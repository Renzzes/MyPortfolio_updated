import { useState } from 'react';
import { MessageSquareText, SendHorizontal, X } from 'lucide-react';
import { sendMessage } from '../chatbot/chatbot';

export default function Chatbox() {
  const profileImage = `${import.meta.env.BASE_URL}myimages/profile.jpg`;
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([
    {
      role: 'assistant',
      content:
        'Hi there! Thanks for visiting my website. Feel free to ask me anything about programming, web development, or my experiences in tech.',
    },
  ]);
  const [error, setError] = useState('');

  const handleSend = async () => {
    const userText = input.trim();
    if (!userText || isLoading) return;

    setError('');
    const history = [...messages];
    setMessages((prev) => [...prev, { role: 'user', content: userText }]);
    setInput('');
    setIsLoading(true);

    try {
      const reply = await sendMessage(userText, history);
      setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Something went wrong.';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {isOpen && (
        <div className="fixed bottom-24 right-5 sm:right-8 z-50 w-[calc(100vw-32px)] sm:w-[410px] rounded-2xl bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 shadow-2xl overflow-hidden">
          <div className="px-4 py-3.5 border-b border-slate-200/80 dark:border-slate-800/80 flex items-start justify-between bg-gradient-to-r from-slate-50 to-white dark:from-slate-900 dark:to-slate-950">
            <div className="flex items-start gap-3">
              <img
                src={profileImage}
                alt="Clarence profile"
                className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-700 shadow-sm"
              />
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Chat with Clarence 👋</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  Online now
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors"
              aria-label="Close chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="h-[390px] p-4 overflow-y-auto bg-slate-50/40 dark:bg-slate-900/20">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-3">
              <img
                src={profileImage}
                alt="Clarence profile"
                className="w-6 h-6 rounded-full object-cover border border-slate-200 dark:border-slate-700"
              />
              Clarence
            </div>

            <div className="space-y-2.5">
              {messages.map((message, index) => (
                <div
                  key={`${message.role}-${index}`}
                  className={`max-w-[88%] px-3.5 py-2.5 rounded-2xl shadow-sm ${
                    message.role === 'assistant'
                      ? 'bg-white dark:bg-slate-800/90 text-slate-900 dark:text-slate-100 rounded-bl-md'
                      : 'ml-auto bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-br-md'
                  }`}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                </div>
              ))}
              {isLoading && (
                <div className="max-w-[88%] px-3.5 py-2.5 text-sm rounded-2xl rounded-bl-md bg-white dark:bg-slate-800/90 text-slate-600 dark:text-slate-300 shadow-sm">
                  Thinking...
                </div>
              )}
            </div>
          </div>

          <div className="border-t border-slate-200/80 dark:border-slate-800/80 p-3.5 bg-white/90 dark:bg-slate-950/90">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                maxLength={1000}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    void handleSend();
                  }
                }}
                placeholder="Type a message..."
                className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 px-3 py-2 text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
              />
              <button
                type="button"
                onClick={() => void handleSend()}
                disabled={isLoading || !input.trim()}
                className="w-10 h-10 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 dark:bg-slate-100 dark:hover:bg-white dark:text-slate-900 text-white inline-flex items-center justify-center transition-colors"
              >
                <SendHorizontal className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-2 flex items-center justify-between">
              <p className="text-[11px] text-slate-600 dark:text-slate-300 font-medium">
                Ask me about programming, web dev, or tech!
              </p>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">{input.length}/1000</span>
            </div>
            {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-5 sm:right-8 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 shadow-xl hover:scale-[1.02] active:scale-[0.98] transition"
        aria-label="Open chat with Clarence"
      >
        <MessageSquareText className="w-4 h-4" />
        <span className="text-sm font-semibold">Chat with Clarence 👋</span>
      </button>
    </>
  );
}

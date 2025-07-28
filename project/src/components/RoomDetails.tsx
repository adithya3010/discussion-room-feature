import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Users, ArrowLeft, Send } from 'lucide-react';

const API_URL = 'http://localhost:5000/api/rooms';

const RoomDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const room = location.state?.room || { name: 'Room', _id: '' };
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Fetch messages for the room
  useEffect(() => {
    const fetchMessages = async () => {
      if (!room._id) return;
      setLoading(true);
      try {
        const res = await fetch(`${API_URL}/${room._id}/messages`);
        const data = await res.json();
        setMessages(data);
      } catch (err) {
        setError('Failed to fetch messages');
      } finally {
        setLoading(false);
      }
    };
    fetchMessages();
  }, [room._id]);

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Send a message
  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !room._id) return;
    setSending(true);
    try {
      // For anonymity, use generic values for name/email/mobile
      const res = await fetch(`${API_URL}/${room._id}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Anonymous',
          email: 'anon@example.com',
          mobile: '0000000000',
          message: input,
        }),
      });
      if (!res.ok) throw new Error('Failed to send message');
      setInput('');
      // Refresh messages
      const updated = await fetch(`${API_URL}/${room._id}/messages`);
      setMessages(await updated.json());
    } catch (err) {
      setError('Failed to send message');
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-100 via-white to-purple-100 px-2 sm:px-4 py-8 sm:py-12 pt-20 sm:pt-24">
      <div className="w-full max-w-xs sm:max-w-4xl bg-white/90 rounded-3xl shadow-2xl p-2 sm:p-8 md:p-12 flex flex-col items-center border border-teal-100 z-10 backdrop-blur-xl animate-fade-in">
        <button className="self-start mb-2 sm:mb-4 flex items-center text-teal-600 hover:text-teal-800" onClick={() => navigate(-1)}>
          <ArrowLeft className="h-5 w-5 mr-1" /> Back
        </button>
        <h2 className="text-lg sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2 text-center">{room.name}</h2>
        <div className="flex items-center gap-2 text-gray-600 mb-4 sm:mb-6">
          <Users className="h-5 w-5" />
          <span>Room ID: {room._id?.slice(-4)}</span>
        </div>
        <div className="w-full flex-1 flex flex-col bg-gradient-to-br from-white to-gray-50 rounded-xl border border-gray-100 p-2 sm:p-4 mb-2 sm:mb-4 max-h-60 sm:max-h-[32rem] overflow-y-auto">
          {loading ? (
            <div className="text-center text-gray-500">Loading messages...</div>
          ) : messages.length === 0 ? (
            <div className="text-center text-gray-500">No messages yet. Start the conversation!</div>
          ) : (
            messages.map((msg, idx) => (
              <div key={msg._id || idx} className={`mb-2 flex ${msg.name === 'Anonymous' ? 'justify-end' : 'justify-start'}`}>
                <div className={`px-3 py-2 sm:px-4 sm:py-2 rounded-2xl shadow text-xs sm:text-sm ${msg.name === 'Anonymous' ? 'bg-teal-100 text-teal-900' : 'bg-gray-100 text-gray-800'}`}>
                  {/* Only show message content and timestamp for anonymity */}
                  <span>{msg.message}</span>
                  {msg.createdAt && (
                    <span className="block text-[10px] text-gray-400 mt-1">{new Date(msg.createdAt).toLocaleTimeString()}</span>
                  )}
                </div>
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>
        {error && <div className="text-red-500 mb-2">{error}</div>}
        <form onSubmit={handleSend} className="w-full flex gap-1 sm:gap-2">
          <input
            className="flex-1 rounded-xl border border-teal-200 p-2 sm:p-3 bg-white/80 focus:outline-none focus:ring-2 focus:ring-teal-400 transition text-xs sm:text-base"
            placeholder="Type your message..."
            value={input}
            onChange={e => setInput(e.target.value)}
            disabled={sending}
          />
          <button type="submit" className="bg-gradient-to-r from-teal-500 to-purple-500 text-white px-3 sm:px-5 py-2 rounded-xl font-medium shadow hover:from-teal-600 hover:to-purple-600 transition flex items-center gap-1" disabled={sending}>
            <Send className="h-5 w-5" />
          </button>
        </form>
      </div>
      <style>{`
        .animate-fade-in { animation: fadeIn 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94); }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(30px);} to { opacity: 1; transform: none; } }
      `}</style>
    </section>
  );
};

export default RoomDetails; 
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Users, ArrowLeft, Send } from 'lucide-react';

const mockMessages = [
  { sender: 'Alice', text: 'Welcome to the room!' },
  { sender: 'Bob', text: 'Glad to be here.' },
  { sender: 'You', text: 'Hi everyone!' },
];

const RoomDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const room = location.state?.room || { topic: 'Room', participants: 1 };
  const [messages, setMessages] = useState(mockMessages);
  const [input, setInput] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      setMessages([...messages, { sender: 'You', text: input }]);
      setInput('');
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-100 via-white to-purple-100 px-2 sm:px-4 py-8 sm:py-12 pt-20 sm:pt-24">
      <div className="w-full max-w-xs sm:max-w-4xl bg-white/90 rounded-3xl shadow-2xl p-2 sm:p-8 md:p-12 flex flex-col items-center border border-teal-100 z-10 backdrop-blur-xl animate-fade-in">
        <button className="self-start mb-2 sm:mb-4 flex items-center text-teal-600 hover:text-teal-800" onClick={() => navigate(-1)}>
          <ArrowLeft className="h-5 w-5 mr-1" /> Back
        </button>
        <h2 className="text-lg sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2 text-center">{room.topic}</h2>
        <div className="flex items-center gap-2 text-gray-600 mb-4 sm:mb-6">
          <Users className="h-5 w-5" />
          <span>{room.participants} participants</span>
        </div>
        <div className="w-full flex-1 flex flex-col bg-gradient-to-br from-white to-gray-50 rounded-xl border border-gray-100 p-2 sm:p-4 mb-2 sm:mb-4 max-h-60 sm:max-h-[32rem] overflow-y-auto">
          {messages.map((msg, idx) => (
            <div key={idx} className={`mb-2 flex ${msg.sender === 'You' ? 'justify-end' : 'justify-start'}`}>
              <div className={`px-3 py-2 sm:px-4 sm:py-2 rounded-2xl shadow text-xs sm:text-sm ${msg.sender === 'You' ? 'bg-teal-100 text-teal-900' : 'bg-gray-100 text-gray-800'}`}>
                <span className="font-semibold mr-2">{msg.sender}:</span> {msg.text}
              </div>
            </div>
          ))}
        </div>
        <form onSubmit={handleSend} className="w-full flex gap-1 sm:gap-2">
          <input
            className="flex-1 rounded-xl border border-teal-200 p-2 sm:p-3 bg-white/80 focus:outline-none focus:ring-2 focus:ring-teal-400 transition text-xs sm:text-base"
            placeholder="Type your message..."
            value={input}
            onChange={e => setInput(e.target.value)}
          />
          <button type="submit" className="bg-gradient-to-r from-teal-500 to-purple-500 text-white px-3 sm:px-5 py-2 rounded-xl font-medium shadow hover:from-teal-600 hover:to-purple-600 transition flex items-center gap-1">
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
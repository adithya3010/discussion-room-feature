import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, MessageCircle, ArrowRight } from 'lucide-react';

const rooms = [
  { topic: 'Mindfulness & Meditation', participants: 12 },
  { topic: 'Overcoming Stress', participants: 8 },
  { topic: 'Nutrition & Wellness', participants: 10 },
  { topic: 'Emotional Support', participants: 15 },
];

const DiscussionRooms = () => {
  const navigate = useNavigate();
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-200 via-white to-purple-200 px-2 sm:px-4 py-8 sm:py-12 pt-20 sm:pt-24">
      <div className="w-full max-w-8xl bg-white/80 rounded-3xl shadow-2xl p-3 sm:p-8 md:p-12 flex flex-col items-center relative overflow-hidden border border-teal-100 z-10 backdrop-blur-xl animate-fade-in">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2 text-center">Discussion Rooms</h1>
        <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 text-center max-w-xs sm:max-w-md">
          Join a room or start a new discussion on topics that matter to you.
        </p>
        <div className="flex flex-col gap-4 sm:gap-6 w-full">
          {rooms.map((room) => (
            <div key={room.topic} className="flex items-center gap-4 p-6 rounded-xl border-2 border-gray-100 bg-white hover:border-teal-300 transition-all">
              <MessageCircle className="h-6 w-6 text-teal-500" />
              <div className="flex-1">
                <h4 className="font-semibold text-lg text-gray-900 mb-1">{room.topic}</h4>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Users className="h-4 w-4" />
                  <span>{room.participants} participants</span>
                </div>
              </div>
              <button
                className="bg-gradient-to-r from-teal-500 to-purple-500 text-white px-6 py-2 rounded-full font-medium shadow hover:from-teal-600 hover:to-purple-600 transition flex items-center gap-2"
                onClick={() => navigate('/room-details', { state: { room } })}
              >
                Join Room <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
        <button
          className="mt-6 sm:mt-8 bg-gradient-to-r from-teal-500 to-purple-500 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-full font-medium shadow hover:from-teal-600 hover:to-purple-600 transition"
          onClick={() => navigate('/create-room')}
        >
          Create New Room
        </button>
      </div>
      <style>{`
        .animate-fade-in { animation: fadeIn 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94); }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(30px);} to { opacity: 1; transform: none; } }
      `}</style>
    </section>
  );
};

export default DiscussionRooms; 
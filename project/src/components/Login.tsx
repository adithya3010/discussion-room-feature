import React, { useState } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { FaApple } from 'react-icons/fa';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login validation
    if (!form.email || !form.password) {
      setError('Please enter both email and password.');
    } else {
      setError('');
      // Simulate successful login
      alert('Logged in (demo only)');
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-100 via-white to-purple-100 px-4 py-12 pt-24">
      <div className="w-full max-w-md bg-white/90 rounded-3xl shadow-2xl flex flex-col items-center p-10 border border-teal-100">
        <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">Sign In to Nirvaha</h1>
        <p className="text-md text-gray-600 mb-8 text-center">Start your wellness journey with us.</p>
        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4 mb-4">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="rounded-full border-2 border-teal-200 p-3 bg-white/90 focus:outline-none focus:ring-2 focus:ring-teal-400 transition text-gray-800"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="rounded-full border-2 border-teal-200 p-3 bg-white/90 focus:outline-none focus:ring-2 focus:ring-teal-400 transition text-gray-800"
            required
          />
          {error && <div className="text-red-500 text-sm text-center">{error}</div>}
          <button type="submit" className="w-full bg-gradient-to-r from-teal-500 to-purple-500 text-white rounded-full py-3 px-6 font-semibold shadow hover:from-teal-600 hover:to-purple-600 transition text-lg">Sign In</button>
        </form>
        <div className="w-full flex items-center gap-2 my-4">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-gray-400 text-sm">or</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>
        <button className="w-full flex items-center justify-center gap-3 bg-white border-2 border-teal-200 rounded-full py-3 px-6 font-semibold text-gray-700 shadow hover:bg-teal-50 transition mb-2">
          <FcGoogle size={24} />
          Sign in with Google
        </button>
        <button className="w-full flex items-center justify-center gap-3 bg-black text-white rounded-full py-3 px-6 font-semibold shadow hover:bg-gray-900 transition mb-2">
          <FaApple size={20} />
          Sign in with Apple
        </button>
        <p className="text-xs text-gray-400 mt-6 text-center">By signing in, you agree to our Terms of Service and Privacy Policy.</p>
      </div>
    </section>
  );
};

export default Login; 
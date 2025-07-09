import React, { useState } from 'react';
import { Briefcase, GraduationCap, Users, CheckCircle, Mail, Building, Phone, Download, ArrowRight } from 'lucide-react';

const ProfessionalPage = () => {
  const [form, setForm] = useState({ name: '', email: '', org: '', type: 'Company', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-200 via-white to-purple-200 px-4 py-12 pt-24 relative overflow-hidden">
      {/* Floating Gradient Shapes */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute animate-float-slow left-10 top-10 w-48 h-48 bg-gradient-to-br from-teal-300 to-purple-200 rounded-full opacity-20 blur-2xl" />
        <div className="absolute animate-float-medium right-20 top-32 w-32 h-32 bg-gradient-to-br from-yellow-200 to-pink-200 rounded-full opacity-20 blur-2xl" />
        <div className="absolute animate-float-fast left-1/2 bottom-10 w-56 h-56 bg-gradient-to-br from-purple-200 to-teal-100 rounded-full opacity-20 blur-2xl" />
      </div>
      <div className="w-full max-w-8xl bg-white/80 rounded-3xl shadow-2xl p-8 md:p-12 flex flex-col items-center relative overflow-hidden border border-teal-100 z-10 backdrop-blur-xl animate-fade-in">
        {/* Hero Section */}
        <div className="w-full flex flex-col items-center mb-12 animate-fade-in">
          <div className="flex items-center gap-4 mb-4">
            <Briefcase className="h-12 w-12 text-teal-600 drop-shadow-xl" />
            <GraduationCap className="h-12 w-12 text-purple-600 drop-shadow-xl" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-2 text-center tracking-tight bg-gradient-to-r from-teal-600 to-purple-600 bg-clip-text text-transparent">Professional Collaboration</h1>
          <p className="text-lg text-gray-700 mb-4 text-center max-w-2xl">
            Partner with Nirvaha to bring holistic wellness to your organization or institution. We offer tailored solutions for companies and educational institutions seeking to enhance mental health, productivity, and community well-being.
          </p>
          <a href="#collab-form" className="mt-2 bg-gradient-to-r from-teal-500 to-purple-500 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:from-teal-600 hover:to-purple-600 transition flex items-center gap-2 text-lg hover:scale-105">
            Start Collaboration <ArrowRight className="h-5 w-5" />
          </a>
        </div>

        {/* Collaboration Types */}
        <div className="w-full grid md:grid-cols-2 gap-8 mb-12 animate-fade-in">
          {/* Corporate Wellness Card */}
          <div className="bg-gradient-to-br from-teal-100 to-white rounded-2xl p-8 shadow-xl border-2 border-teal-200 flex flex-col hover:scale-[1.025] hover:shadow-2xl transition-all duration-200">
            <div className="flex items-center gap-3 mb-4">
              <Briefcase className="h-7 w-7 text-teal-600" />
              <h2 className="text-2xl font-bold text-teal-700">Corporate Wellness</h2>
            </div>
            <ul className="list-disc pl-8 text-gray-700 mb-2">
              <li>Employee wellness assessments and analytics</li>
              <li>Stress management workshops and mindfulness training</li>
              <li>24/7 AI-powered emotional support for staff</li>
              <li>Executive coaching and leadership programs</li>
              <li>Custom wellness events and team-building activities</li>
              <li>Confidential teletherapy and crisis support</li>
            </ul>
          </div>
          {/* University Partnerships Card */}
          <div className="bg-gradient-to-br from-purple-100 to-white rounded-2xl p-8 shadow-xl border-2 border-purple-200 flex flex-col hover:scale-[1.025] hover:shadow-2xl transition-all duration-200">
            <div className="flex items-center gap-3 mb-4">
              <GraduationCap className="h-7 w-7 text-purple-600" />
              <h2 className="text-2xl font-bold text-purple-700">University & School Partnerships</h2>
            </div>
            <ul className="list-disc pl-8 text-gray-700 mb-2">
              <li>Student counseling and mental health resources</li>
              <li>Faculty and staff wellness programs</li>
              <li>On-campus and virtual wellness events</li>
              <li>Peer support and discussion rooms for students</li>
              <li>Workshops on emotional intelligence and resilience</li>
              <li>Research collaborations in mental health and AI</li>
            </ul>
          </div>
        </div>

        {/* Benefits & Steps Section */}
        <div className="w-full grid md:grid-cols-2 gap-8 mb-12 animate-fade-in">
          {/* Benefits Card */}
          <div className="bg-gradient-to-r from-teal-50 to-purple-100 rounded-xl p-8 flex flex-col items-center text-center shadow-lg border-2 border-teal-200 hover:scale-[1.02] hover:shadow-2xl transition-all duration-200">
            <Users className="h-8 w-8 text-teal-600 mb-2 drop-shadow" />
            <h3 className="font-semibold text-2xl mb-2 text-teal-700">Why Partner with Nirvaha?</h3>
            <ul className="list-disc pl-4 text-gray-700 text-left">
              <li>Customizable, scalable wellness solutions</li>
              <li>HIPAA-compliant, secure data handling</li>
              <li>Evidence-based, holistic approach</li>
              <li>Dedicated account management</li>
              <li>Proven results in engagement and well-being</li>
            </ul>
          </div>
          {/* Steps Card */}
          <div className="bg-gradient-to-r from-purple-50 to-teal-100 rounded-xl p-8 flex flex-col items-center text-center shadow-lg border-2 border-purple-200 hover:scale-[1.02] hover:shadow-2xl transition-all duration-200">
            <CheckCircle className="h-8 w-8 text-green-600 mb-2 drop-shadow" />
            <h3 className="font-semibold text-2xl mb-2 text-purple-700">How to Collaborate</h3>
            <ol className="list-decimal pl-4 text-gray-700 text-left">
              <li>Contact us with your organization or institution details</li>
              <li>Schedule a discovery call with our wellness team</li>
              <li>Receive a tailored proposal and demo</li>
              <li>Onboard your team or students to Nirvaha</li>
              <li>Ongoing support and impact measurement</li>
            </ol>
          </div>
        </div>

        {/* Download Brochure & Requirements */}
        <div className="w-full flex flex-col md:flex-row gap-6 mb-12 justify-center items-center animate-fade-in">
          <a href="/brochure.pdf" download className="flex items-center gap-2 bg-gradient-to-r from-teal-500 to-purple-500 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:from-teal-600 hover:to-purple-600 transition text-center text-lg hover:scale-105">
            <Download className="h-5 w-5" /> Company Brochure
          </a>
          <a href="/collaboration-requirements.pdf" download className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-teal-500 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:from-purple-600 hover:to-teal-600 transition text-center text-lg hover:scale-105">
            <Download className="h-5 w-5" /> Collaboration Requirements
          </a>
        </div>

        {/* Contact Form */}
        <div id="collab-form" className="w-full max-w-xl mt-8 bg-white/90 rounded-2xl shadow-xl p-8 border-2 border-teal-200 animate-fade-in">
          <h2 className="text-2xl font-bold text-gray-900 mb-2 flex items-center gap-2"><Mail className="h-6 w-6 text-teal-600" /> Partnership Inquiry</h2>
          <p className="text-gray-600 mb-6">Fill out the form below and our team will reach out to you within 24 hours.</p>
          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                required
                className="rounded-xl border border-teal-200 p-4 bg-white/80 focus:outline-none focus:ring-2 focus:ring-teal-400 transition"
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                required
                className="rounded-xl border border-teal-200 p-4 bg-white/80 focus:outline-none focus:ring-2 focus:ring-teal-400 transition"
              />
              <input
                type="text"
                name="org"
                placeholder="Organization / Institution"
                value={form.org}
                onChange={handleChange}
                required
                className="rounded-xl border border-teal-200 p-4 bg-white/80 focus:outline-none focus:ring-2 focus:ring-teal-400 transition"
              />
              <select
                name="type"
                value={form.type}
                onChange={handleChange}
                className="rounded-xl border border-teal-200 p-4 bg-white/80 focus:outline-none focus:ring-2 focus:ring-teal-400 transition"
              >
                <option value="Company">Company</option>
                <option value="Educational Institution">Educational Institution</option>
              </select>
              <textarea
                name="message"
                placeholder="Tell us about your collaboration goals..."
                value={form.message}
                onChange={handleChange}
                rows={4}
                className="rounded-xl border border-teal-200 p-4 bg-white/80 focus:outline-none focus:ring-2 focus:ring-teal-400 transition"
              />
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-teal-500 to-purple-500 text-white py-3 rounded-xl font-semibold text-lg shadow-lg hover:from-teal-600 hover:to-purple-600 transition-all duration-200 hover:scale-105"
              >
                Submit Inquiry
              </button>
            </form>
          ) : (
            <div className="flex flex-col items-center mt-8 animate-fade-in">
              <CheckCircle className="h-12 w-12 text-green-500 mb-4 animate-bounce" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">Thank you for your interest!</h2>
              <p className="text-lg text-gray-700 mb-4 text-center">Our team will contact you soon to discuss your collaboration.</p>
            </div>
          )}
        </div>

        {/* Contact Info */}
        <div className="w-full flex flex-col md:flex-row justify-center items-center gap-8 mt-12 animate-fade-in">
          <div className="flex items-center gap-2 text-gray-700"><Building className="h-5 w-5 text-teal-600" /> Nirvaha HQ: Hyderabad, India</div>
          <div className="flex items-center gap-2 text-gray-700"><Phone className="h-5 w-5 text-teal-600" /> 7780754541</div>
          <div className="flex items-center gap-2 text-gray-700"><Mail className="h-5 w-5 text-teal-600" /> nirvaha6@gmail.com</div>
        </div>
      </div>
      {/* Custom Animations */}
      <style>{`
        @keyframes float-slow { 0% { transform: translateY(0); } 50% { transform: translateY(-30px); } 100% { transform: translateY(0); } }
        @keyframes float-medium { 0% { transform: translateY(0); } 50% { transform: translateY(-15px); } 100% { transform: translateY(0); } }
        @keyframes float-fast { 0% { transform: translateY(0); } 50% { transform: translateY(-50px); } 100% { transform: translateY(0); } }
        .animate-float-slow { animation: float-slow 8s ease-in-out infinite; }
        .animate-float-medium { animation: float-medium 5s ease-in-out infinite; }
        .animate-float-fast { animation: float-fast 12s ease-in-out infinite; }
        .animate-fade-in { animation: fadeIn 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94); }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(40px);} to { opacity: 1; transform: none; } }
      `}</style>
    </section>
  );
};

export default ProfessionalPage; 
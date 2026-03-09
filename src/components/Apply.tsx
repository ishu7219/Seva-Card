import React, { useState } from 'react';
import { motion } from 'motion/react';
import { UserPlus, Calendar, Phone, ArrowRight, CheckCircle2, ShieldCheck, Heart, Users, Sparkles, LayoutDashboard, ScanLine, Building2, Shield, QrCode, Activity } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

export const Apply: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', dob: '', mobile: '', category: 'Standard' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/members', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Registration failed');
      setSuccess(data);
    } catch (err: any) {
      setError(err.message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fillDemoData = () => {
    setFormData({
      name: 'John Doe',
      dob: '1985-05-15',
      mobile: '9876543210',
      category: 'Standard'
    });
  };

  if (success) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white p-10 rounded-[3rem] shadow-2xl border border-brand-beige text-center"
        >
          <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="text-emerald-500 w-10 h-10" />
          </div>
          <h2 className="text-3xl font-serif text-[#002B45] mb-4">Registration Successful!</h2>
          <p className="text-brand-jumbo mb-8 font-medium">Your SEVA Card is ready. <br /> Member ID: <span className="font-black text-brand-blue">{success.member_id}</span></p>
          <button
            onClick={() => navigate('/card', { state: { member: success } })}
            className="w-full bg-[#002B45] text-white py-5 rounded-full font-bold text-lg hover:bg-[#001a2b] transition-all flex items-center justify-center gap-3 shadow-xl shadow-[#002B45]/20"
          >
            View My SEVA Card <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-[90vh] flex items-center justify-center p-4 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-lg w-full bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-brand-beige"
      >
        {/* Header Area */}
        <div className="bg-[#002B45] p-10 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/10 rounded-full -mr-16 -mt-16 blur-2xl" />
          <div className="relative z-10 flex flex-col items-center gap-4">
            <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20">
              <UserPlus className="text-white w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h1 className="text-3xl font-serif text-white">Join SEVA Card</h1>
              <p className="text-white/60 text-sm font-medium">Become a member and unlock community benefits.</p>
            </div>
          </div>
        </div>

        {/* Form Area */}
        <div className="p-10 space-y-8">
          <div className="flex justify-end">
            <button 
              onClick={fillDemoData}
              className="text-[10px] font-black uppercase tracking-widest text-brand-blue hover:text-brand-deep-blue transition-all"
            >
              Fill with Demo Data
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-sm font-bold text-center"
              >
                {error}
              </motion.div>
            )}

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-jumbo flex items-center gap-2 px-1">
                Full Name
              </label>
              <input
                required
                type="text"
                placeholder="John Doe"
                className="w-full px-6 py-4.5 rounded-2xl border border-brand-beige focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/5 outline-none transition-all bg-brand-beige/5 font-medium"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-jumbo flex items-center gap-2 px-1">
                Date of Birth
              </label>
              <div className="relative">
                <input
                  required
                  type="date"
                  className="w-full px-6 py-4.5 rounded-2xl border border-brand-beige focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/5 outline-none transition-all bg-brand-beige/5 font-medium"
                  value={formData.dob}
                  onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-jumbo flex items-center gap-2 px-1">
                Mobile Number
              </label>
              <input
                required
                type="tel"
                placeholder="9876543210"
                className="w-full px-6 py-4.5 rounded-2xl border border-brand-beige focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/5 outline-none transition-all bg-brand-beige/5 font-medium"
                value={formData.mobile}
                onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
              />
            </div>

            <button
              disabled={loading}
              type="submit"
              className="w-full bg-[#00B4D8] text-white py-5 rounded-full font-black text-lg hover:bg-brand-blue transition-all disabled:opacity-50 flex items-center justify-center gap-2 shadow-xl shadow-[#00B4D8]/20 mt-4"
            >
              {loading ? 'Processing...' : 'Get My SEVA Card'}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

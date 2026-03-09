import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'motion/react';
import { Lock, User, ShieldCheck, ArrowRight } from 'lucide-react';

export const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');
      
      login(data);
      if (data.role === 'admin') {
        navigate('/admin');
      } else {
        localStorage.setItem('partner_id', data.partner_id);
        navigate('/scan');
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white p-10 rounded-[3rem] border border-brand-beige shadow-sm"
      >
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-brand-blue/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <ShieldCheck className="text-brand-blue w-10 h-10" />
          </div>
          <h1 className="text-3xl font-extrabold text-brand-deep-blue tracking-tight">Secure Login</h1>
          <p className="text-brand-jumbo font-medium">Access your SEVA Card portal</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-brand-jumbo ml-4">Username</label>
            <div className="relative">
              <User className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-jumbo" />
              <input 
                required
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                className="w-full pl-16 pr-8 py-4 bg-brand-beige/10 border-none rounded-2xl text-brand-deep-blue font-bold outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-brand-jumbo ml-4">Password</label>
            <div className="relative">
              <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-jumbo" />
              <input 
                required
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full pl-16 pr-8 py-4 bg-brand-beige/10 border-none rounded-2xl text-brand-deep-blue font-bold outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all"
              />
            </div>
          </div>

          {error && (
            <div className="p-4 bg-red-50 text-red-600 rounded-2xl text-sm font-bold text-center">
              {error}
            </div>
          )}

          <button 
            disabled={loading}
            className="w-full py-5 bg-brand-deep-blue text-white rounded-2xl text-sm font-extrabold uppercase tracking-widest hover:bg-brand-blue transition-all shadow-xl shadow-brand-deep-blue/20 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? 'Authenticating...' : 'Login Now'} <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-10 pt-8 border-t border-brand-beige text-center">
          <p className="text-xs font-bold text-brand-jumbo uppercase tracking-widest">
            Default Admin: <span className="text-brand-deep-blue">admin / admin123</span>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

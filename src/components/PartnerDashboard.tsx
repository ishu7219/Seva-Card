import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { 
  Activity, 
  Clock, 
  TrendingUp, 
  ArrowUpRight, 
  CheckCircle2, 
  Building2,
  ScanLine,
  CreditCard
} from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import { format } from 'date-fns';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export const PartnerDashboard: React.FC = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    if (!user?.partner_id) return;
    try {
      const res = await fetch(`/api/partner/stats/${user.partner_id}`);
      const data = await res.json();
      setStats(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, [user]);

  if (loading) return <div className="p-20 text-center font-bold text-brand-jumbo uppercase tracking-widest">Loading Partner Data...</div>;

  const summaryCards = [
    { label: 'Total Scans', value: stats?.summary.totalScans, icon: ScanLine, color: 'text-brand-blue', bg: 'bg-brand-blue/10' },
    { label: 'Approved Scans', value: stats?.summary.approvedScans, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Total Revenue', value: `₹${stats?.summary.revenue?.toLocaleString()}`, icon: TrendingUp, color: 'text-brand-deep-blue', bg: 'bg-brand-deep-blue/10' },
    { label: 'Commission Paid', value: `₹${stats?.summary.commission?.toLocaleString()}`, icon: Activity, color: 'text-brand-jumbo', bg: 'bg-brand-beige/30' },
  ];

  const lineData = {
    labels: stats?.trends.map((t: any) => format(new Date(t.date), 'MMM dd')) || [],
    datasets: [
      {
        label: 'Daily Scans',
        data: stats?.trends.map((t: any) => t.count) || [],
        borderColor: '#0194DA',
        backgroundColor: 'rgba(1, 148, 218, 0.1)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-brand-deep-blue tracking-tight">Partner Dashboard</h1>
          <p className="text-brand-jumbo font-medium mt-1">Welcome back, <span className="text-brand-blue font-bold">{stats?.partner?.name}</span> • {user?.partner_id}</p>
        </div>
        <div className="flex gap-3">
          <div className="px-6 py-3 bg-white border border-brand-beige rounded-full text-xs font-bold text-brand-jumbo flex items-center gap-2">
            <Building2 className="w-4 h-4" /> {stats?.partner?.location}
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {summaryCards.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-8 rounded-[2.5rem] border border-brand-beige shadow-sm hover:shadow-md transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 ${card.bg} rounded-2xl flex items-center justify-center`}>
                <card.icon className={`${card.color} w-6 h-6`} />
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black uppercase tracking-widest text-brand-jumbo">{card.label}</p>
              <h3 className="text-3xl font-black text-brand-deep-blue">{card.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart */}
        <div className="lg:col-span-2 bg-white p-10 rounded-[3rem] border border-brand-beige shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-extrabold text-brand-deep-blue">Scan Activity</h3>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-brand-blue/10 text-brand-blue text-[10px] font-black rounded-full uppercase">Last 7 Days</span>
            </div>
          </div>
          <div className="h-[300px]">
            <Line 
              data={lineData} 
              options={{ 
                responsive: true, 
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                  y: { beginAtZero: true, grid: { display: false } },
                  x: { grid: { display: false } }
                }
              }} 
            />
          </div>
        </div>

        {/* Recent Logs */}
        <div className="bg-white p-10 rounded-[3rem] border border-brand-beige shadow-sm">
          <h3 className="text-xl font-extrabold text-brand-deep-blue mb-8">Recent Scans</h3>
          <div className="space-y-6">
            {stats?.recentLogs.slice(0, 5).map((log: any, i: number) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    log.result === 'APPROVED' ? 'bg-emerald-50 text-emerald-500' : 'bg-red-50 text-red-500'
                  }`}>
                    {log.result === 'APPROVED' ? <CheckCircle2 className="w-5 h-5" /> : <Activity className="w-5 h-5" />}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-brand-deep-blue">{log.member_id}</p>
                    <p className="text-[10px] text-brand-jumbo font-medium">{format(new Date(log.scan_time), 'HH:mm • MMM dd')}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-[10px] font-black uppercase tracking-widest ${
                    log.result === 'APPROVED' ? 'text-emerald-600' : 'text-red-600'
                  }`}>{log.result}</p>
                  <p className="text-xs font-bold text-brand-deep-blue">₹{log.revenue}</p>
                </div>
              </div>
            ))}
            {stats?.recentLogs.length === 0 && (
              <div className="text-center py-10">
                <p className="text-brand-jumbo font-bold">No scans yet</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

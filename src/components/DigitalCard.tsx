import React from 'react';
import { motion } from 'motion/react';
import { QRCodeSVG } from 'qrcode.react';
import { Shield, Download, Share2 } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { format } from 'date-fns';

export const DigitalCard: React.FC = () => {
  const location = useLocation();
  const member = location.state?.member;

  if (!member) {
    return (
      <div className="max-w-md mx-auto text-center py-20">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Shield className="text-gray-400 w-10 h-10" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">No Card Found</h2>
        <p className="text-gray-500 mb-8">Please register first to view your digital SEVA Card.</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto space-y-6 pb-20">
      {/* Demo Badge */}
      <div className="flex justify-center">
        <span className="px-4 py-1 bg-[#FFD700] text-black text-[10px] font-black rounded-full uppercase tracking-widest shadow-sm">
          Demo Mode: Sample Card
        </span>
      </div>

      {/* Main SEVA Card */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative aspect-[1.6/1] w-full bg-[#002B45] rounded-[2rem] p-8 text-white shadow-2xl overflow-hidden"
      >
        {/* Subtle Background Pattern */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl" />
        
        <div className="relative h-full flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">SEVA Card</h1>
              <p className="text-[10px] uppercase tracking-[0.2em] opacity-60 font-medium">Digital Membership</p>
            </div>
            <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/10">
              <Shield className="w-5 h-5 text-brand-blue" />
            </div>
          </div>

          <div>
            <p className="text-[9px] uppercase tracking-[0.2em] opacity-50 mb-1 font-bold">Member Name</p>
            <h2 className="text-2xl font-bold truncate tracking-tight">{member.name}</h2>
          </div>

          <div className="flex justify-between items-end">
            <div>
              <p className="text-[9px] uppercase tracking-[0.2em] opacity-50 mb-1 font-bold">Member ID</p>
              <p className="font-mono font-bold text-sm tracking-widest">{member.member_id}</p>
            </div>
            <div className="text-right">
              <p className="text-[9px] uppercase tracking-[0.2em] opacity-50 mb-1 font-bold">Valid Thru</p>
              <p className="font-bold text-sm uppercase">{format(new Date(member.valid_until), 'MMM yyyy')}</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* QR Code Section Card */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-[2rem] p-8 shadow-xl border border-brand-beige flex flex-col items-center"
      >
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-jumbo mb-8">
          Scan at Partner Locations
        </p>

        <div className="bg-brand-beige/5 p-8 rounded-[2.5rem] border border-brand-beige/20 mb-8">
          <QRCodeSVG 
            value={member.member_id} 
            size={180}
            level="H"
            includeMargin={false}
          />
        </div>

        <div className="flex items-center gap-2 mb-10">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600">
            Card Status: Active
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 w-full">
          <button className="flex items-center justify-center gap-2 py-3 px-4 bg-white border border-brand-beige rounded-xl text-[10px] font-black uppercase tracking-widest text-brand-jumbo hover:bg-brand-beige/10 transition-all">
            <Download className="w-4 h-4" /> Download
          </button>
          <button className="flex items-center justify-center gap-2 py-3 px-4 bg-brand-blue text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-brand-deep-blue transition-all shadow-lg shadow-brand-blue/20">
            <Share2 className="w-4 h-4" /> Share Card
          </button>
        </div>
      </motion.div>
    </div>
  );
};

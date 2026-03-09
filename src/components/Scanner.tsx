import React, { useEffect, useState, useRef } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import { motion, AnimatePresence } from 'motion/react';
import { Scan, ShieldCheck, ShieldAlert, ShieldX, RefreshCw, Camera, ArrowLeft, ScanLine, Building2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const Scanner: React.FC = () => {
  const { user } = useAuth();
  const [scanResult, setScanResult] = useState<any>(null);
  const [scanning, setScanning] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [partnerId] = useState(user?.partner_id || '');
  const [isManualEntry, setIsManualEntry] = useState(false);
  const [manualMemberId, setManualMemberId] = useState('');
  const [isValidating, setIsValidating] = useState(false);
  const html5QrCodeRef = useRef<Html5Qrcode | null>(null);

  const startScanner = async () => {
    setCameraError(null);
    setScanning(true);
    
    setTimeout(async () => {
      try {
        const html5QrCode = new Html5Qrcode("reader");
        html5QrCodeRef.current = html5QrCode;

        const config = { fps: 10, qrbox: { width: 250, height: 250 } };

        await html5QrCode.start(
          { facingMode: "environment" },
          config,
          onScanSuccess,
          onScanFailure
        );
      } catch (err: any) {
        console.error("Camera start error:", err);
        setCameraError(err.message || "Could not access camera. Please ensure permissions are granted.");
        setScanning(false);
      }
    }, 100);
  };

  const stopScanner = async () => {
    if (html5QrCodeRef.current && html5QrCodeRef.current.isScanning) {
      try {
        await html5QrCodeRef.current.stop();
        html5QrCodeRef.current = null;
      } catch (err) {
        console.error("Stop error:", err);
      }
    }
    setScanning(false);
  };

  useEffect(() => {
    return () => {
      stopScanner();
    };
  }, []);

  async function onScanSuccess(decodedText: string) {
    await stopScanner();

    try {
      const res = await fetch('/api/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ member_id: decodedText, partner_id: partnerId }),
      });
      const data = await res.json();
      setScanResult(data);
    } catch (err) {
      setScanResult({ result: 'ERROR', reason: 'Connection failed' });
    }
  }

  const handleManualValidate = async () => {
    if (!manualMemberId.trim()) return;
    
    setIsValidating(true);
    try {
      const res = await fetch('/api/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ member_id: manualMemberId, partner_id: partnerId }),
      });
      const data = await res.json();
      setScanResult(data);
      setIsManualEntry(false);
      setManualMemberId('');
    } catch (err) {
      setScanResult({ result: 'ERROR', reason: 'Connection failed' });
    } finally {
      setIsValidating(false);
    }
  };

  function onScanFailure(error: any) {
    // Silently ignore scan failures
  }

  const getResultUI = () => {
    if (!scanResult) return null;

    const config: any = {
      APPROVED: {
        icon: ShieldCheck,
        color: 'text-green-600',
        bg: 'bg-green-50',
        title: 'Valid Member',
        desc: 'Access granted for SEVA services.'
      },
      EXPIRED: {
        icon: ShieldAlert,
        color: 'text-orange-600',
        bg: 'bg-orange-50',
        title: 'Membership Expired',
        desc: 'Please ask member to renew their card.'
      },
      INVALID: {
        icon: ShieldX,
        color: 'text-red-600',
        bg: 'bg-red-50',
        title: 'Invalid Card',
        desc: 'No record found for this ID.'
      },
      ERROR: {
        icon: ShieldX,
        color: 'text-gray-600',
        bg: 'bg-gray-50',
        title: 'System Error',
        desc: 'Could not connect to validation server.'
      }
    };

    const current = config[scanResult.result] || config.INVALID;
    const Icon = current.icon;

    return (
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="max-w-md mx-auto"
      >
        <div className={`${current.bg} p-10 rounded-[2.5rem] text-center border border-white shadow-xl`}>
          <div className={`w-20 h-20 ${current.bg} rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-white shadow-sm`}>
            <Icon className={`${current.color} w-10 h-10`} />
          </div>
          <h2 className={`text-3xl font-bold ${current.color} mb-2`}>{current.title}</h2>
          <p className="text-gray-500 mb-2">{current.desc}</p>
          {scanResult.reason && (
            <p className="text-sm font-bold text-gray-400 mb-8 uppercase tracking-widest">{scanResult.reason}</p>
          )}

          {scanResult.member && (
            <div className="bg-white/50 backdrop-blur-sm p-6 rounded-2xl mb-8 text-left border border-white">
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Member Details</p>
              <p className="text-lg font-bold text-gray-900">{scanResult.member.name}</p>
              <p className="text-sm font-mono text-gray-500">{scanResult.member.member_id}</p>
            </div>
          )}

          <button
            onClick={() => {
              setScanResult(null);
              startScanner();
            }}
            className="w-full bg-brand-deep-blue text-white py-4 rounded-2xl font-bold hover:bg-brand-blue transition-all flex items-center justify-center gap-2 shadow-xl shadow-brand-deep-blue/20"
          >
            <RefreshCw className="w-4 h-4" /> Scan Next
          </button>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="max-w-3xl mx-auto py-12 px-4">
      <Link to="/" className="inline-flex items-center gap-2 text-brand-blue font-bold text-sm mb-8 hover:opacity-80 transition-all">
        <ArrowLeft className="w-4 h-4" /> Back to Home
      </Link>

      <AnimatePresence mode="wait">
        {!scanning && !scanResult ? (
          <motion.div
            key="start"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-12 rounded-3xl shadow-2xl shadow-brand-beige/20 border border-brand-beige space-y-10"
          >
            <div className="space-y-3">
              <h1 className="text-5xl font-extrabold text-brand-deep-blue tracking-tight">Partner Scanner</h1>
              <p className="text-brand-gray text-lg font-medium">Scan member QR codes to validate membership</p>
            </div>

            <div className="bg-brand-blue/5 p-6 rounded-2xl border border-brand-blue/10 flex items-center gap-4">
              <div className="w-12 h-12 bg-brand-blue/10 rounded-xl flex items-center justify-center">
                <Building2 className="text-brand-blue w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-brand-blue">Logged in as Partner</p>
                <p className="text-lg font-bold text-brand-deep-blue">{partnerId}</p>
              </div>
            </div>

            {cameraError && (
              <p className="text-sm text-red-500 bg-red-50 p-4 rounded-xl border border-red-100 font-medium">{cameraError}</p>
            )}

            {isManualEntry ? (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                className="space-y-4 pt-4 border-t border-brand-beige"
              >
                <label className="text-sm font-bold text-brand-jumbo uppercase tracking-widest">Member ID</label>
                <div className="flex gap-4">
                  <input 
                    type="text" 
                    value={manualMemberId}
                    onChange={(e) => setManualMemberId(e.target.value)}
                    placeholder="e.g. SEVA-0001"
                    className="flex-1 px-6 py-4 bg-brand-beige/10 border border-brand-beige rounded-2xl focus:ring-4 focus:ring-brand-blue/10 focus:border-brand-blue outline-none transition-all font-mono text-xl font-bold text-brand-deep-blue"
                  />
                  <button
                    onClick={handleManualValidate}
                    disabled={isValidating || !manualMemberId.trim()}
                    className="px-8 bg-brand-deep-blue text-white rounded-2xl font-bold hover:bg-brand-blue transition-all disabled:opacity-50"
                  >
                    {isValidating ? '...' : 'Validate Member'}
                  </button>
                </div>
                <button 
                  onClick={() => setIsManualEntry(false)}
                  className="text-sm text-brand-jumbo font-bold hover:text-brand-deep-blue"
                >
                  Cancel Manual Entry
                </button>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                <button
                  onClick={startScanner}
                  disabled={!partnerId}
                  className="bg-brand-blue text-white py-6 rounded-full font-extrabold text-xl hover:bg-brand-deep-blue transition-all shadow-xl shadow-brand-blue/20 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ScanLine className="w-6 h-6" /> Start Scanning
                </button>
                <button
                  onClick={() => setIsManualEntry(true)}
                  disabled={!partnerId}
                  className="bg-white text-brand-blue border-2 border-brand-blue py-6 rounded-full font-extrabold text-xl hover:bg-brand-beige/10 transition-all flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Manual Entry
                </button>
              </div>
            )}
          </motion.div>
        ) : scanning ? (
          <motion.div
            key="scanner"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="bg-white p-4 rounded-[2.5rem] shadow-sm border border-brand-beige overflow-hidden relative"
          >
            <div id="reader" className="w-full rounded-2xl overflow-hidden min-h-[300px] bg-slate-900" />
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
              <div className="w-64 h-64 border-2 border-brand-blue/30 rounded-3xl relative">
                <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-brand-blue rounded-tl-xl" />
                <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-brand-blue rounded-tr-xl" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-brand-blue rounded-bl-xl" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-brand-blue rounded-tr-xl" />
                <motion.div 
                  animate={{ top: ['10%', '90%', '10%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="absolute left-0 right-0 h-0.5 bg-brand-blue shadow-[0_0_15px_rgba(1,148,218,0.5)]"
                />
              </div>
            </div>
            <button 
              onClick={stopScanner}
              className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white/20 backdrop-blur-md text-white px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest border border-white/30"
            >
              Cancel
            </button>
          </motion.div>
        ) : (
          getResultUI()
        )}
      </AnimatePresence>
    </div>
  );
};

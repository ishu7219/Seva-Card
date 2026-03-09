import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Heart,
  UserPlus,
  CreditCard,
  ScanLine,
  LayoutDashboard,
  Shield,
  LogIn
} from "lucide-react";

const FloatingNav = () => {

  const location = useLocation();

  // temporary user state (replace later with auth)
  const user = null;

  const navItems = [
    { path: "/", label: "Home", icon: Heart, show: true },
    { path: "/apply", label: "Join", icon: UserPlus, show: !user },
    { path: "/card", label: "Card", icon: CreditCard, show: true },
    { path: "/scanner", label: "Scan", icon: ScanLine, show: false },
    { path: "/partner-dashboard", label: "Stats", icon: LayoutDashboard, show: false },
    { path: "/admin", label: "Admin", icon: Shield, show: false },
    { path: "/login", label: "Login", icon: LogIn, show: !user }
  ];

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 px-4">

      <nav className="bg-white/90 backdrop-blur-xl border border-gray-200 shadow-xl rounded-full px-6 py-3 flex items-center gap-3 sm:gap-5">

        {navItems
          .filter((item) => item.show)
          .map((item) => {

            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center justify-center min-w-[60px] py-1 rounded-2xl transition-all ${
                  isActive
                    ? "text-[#0194da] bg-[#0194da]/10"
                    : "text-gray-500 hover:text-[#0194da] hover:bg-gray-100"
                }`}
              >
                <Icon className="w-5 h-5" />

                <span className="text-[9px] font-bold uppercase tracking-widest mt-1">
                  {item.label}
                </span>
              </Link>
            );
          })}

      </nav>

    </div>
  );
};

export default FloatingNav;
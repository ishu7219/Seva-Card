import React from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar: React.FC = () => {

  const location = useLocation();

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">

          <span className="font-extrabold text-2xl tracking-tighter text-[#002B45] leading-none">
            SEVA <span className="text-[#0194da]">Card</span>
          </span>

        </Link>

        {/* Right Navigation */}
        <div className="flex items-center gap-8">

          {/* FAQ Link */}
          <Link
            to="/faq"
            className={`text-xs font-extrabold uppercase tracking-widest transition-all ${
              location.pathname === "/faq"
                ? "text-[#0194da]"
                : "text-gray-500 hover:text-[#002B45]"
            }`}
          >
            FAQ
          </Link>

          {/* Contact Button */}
          <button className="px-6 py-2.5 bg-[#0194da] text-white rounded-full text-xs font-extrabold uppercase tracking-widest hover:bg-[#017bb8] transition-all shadow-lg">

            Contact Us

          </button>

        </div>

      </div>

    </header>
  );
};

export default Navbar;
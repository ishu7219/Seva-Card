import React from "react";
import { FaLinkedin, FaInstagram, FaYoutube, FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-100 text-gray-700 py-16 mt-20">

      <div className="max-w-7xl mx-auto px-6">

        {/* Main Grid */}
        <div className="grid md:grid-cols-3 gap-10">

          {/* Column 1 */}
          <div>
            <h2 className="text-2xl font-bold text-[#0194da]">
              SEVA Card
            </h2>

            <p className="text-gray-600 mt-3">
              Empowering senior citizens with verified healthcare,
              services and trusted partners.
            </p>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="font-bold text-lg mb-4">
              Contact Us
            </h3>

            <div className="space-y-3">

              <p className="flex items-center gap-2">
                <FaPhone /> +91-9373262760
              </p>

              <p className="flex items-center gap-2">
                <FaEnvelope /> theanandam01@gmail.com
              </p>

              <p className="flex items-center gap-2">
                <FaMapMarkerAlt /> Nagpur, India
              </p>

            </div>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="font-bold text-lg mb-4">
              Follow Us
            </h3>

            <div className="flex gap-4 text-xl text-[#0194da]">

              <FaLinkedin className="cursor-pointer hover:scale-110 transition" />

              <FaInstagram className="cursor-pointer hover:scale-110 transition" />

              <FaYoutube className="cursor-pointer hover:scale-110 transition" />

            </div>

          </div>

        </div>
        {/* --- Disclaimer Section --- */}
          <div className="mt-12 pt-8 border-t border-gray-300">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            <div className="lg:col-span-4 space-y-4">
              <h4 className="text-xs font-bold text-gray-800 uppercase tracking-widest">
                Disclaimer
              </h4>
              <p className="text-[16px] leading-relaxed text-gray-500 text-justify md:text-left">
                The information on this website is provided for informational purposes only. SEVA Card connects users with partner services but does not guarantee the accuracy or reliability of third-party information. Users are responsible for verifying details independently. SEVA Card is not liable for any decisions or actions taken based on the content of this website.
              </p>
              
              {/* Centered Copyright Line */}
              <p className="text-xs text-gray-400 pt-6 text-center w-full block">
                © {new Date().getFullYear()} Anandam. All rights reserved.
              </p>
            </div>
          </div>
        </div>

        

      </div>

    </footer>
  );
};

export default Footer;
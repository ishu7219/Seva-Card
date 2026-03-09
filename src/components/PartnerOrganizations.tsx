import React from "react";
import { motion } from "motion/react";
import { QrCode, Building2, Shield, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export const PartnerOrganizations: React.FC = () => {
  const cards = [
    {
      icon: QrCode,
      title: "Instant Verification",
      desc: "Scan SEVA Cards instantly to verify member identity and status.",
    },
    {
      icon: Building2,
      title: "Grow Your Reach",
      desc: "Connect with thousands of verified senior citizens in your area.",
    },
    {
      icon: Shield,
      title: "Trusted Network",
      desc: "Be part of Anandam's trusted partner ecosystem for senior care.",
    },
  ];

  return (
    <section className="bg-white py-16 rounded-[3rem] border border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 space-y-12">

        <div className="text-center space-y-4">
          <h2 className="text-4xl font-black text-[#002B45]">
            For Partner Organizations
          </h2>
          <p className="text-gray-600 font-medium">
            Join the SEVA network and serve verified senior citizens
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white p-10 rounded-[2rem] border border-gray-200 text-center space-y-6"
            >
              <div className="w-16 h-16 bg-[#0194da]/10 rounded-2xl flex items-center justify-center mx-auto">
                <card.icon className="w-8 h-8 text-[#0194da]" />
              </div>

              <div>
                <h3 className="text-xl font-black text-[#002B45]">
                  {card.title}
                </h3>
                <p className="text-gray-500 text-sm mt-2">{card.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center">
          <Link
            to="/login"
            className="px-10 py-4 bg-[#0194da] text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-[#017bb5]"
          >
            Become a Partner <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

      </div>
    </section>
  );
};
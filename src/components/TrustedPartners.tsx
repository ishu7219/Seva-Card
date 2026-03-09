import React from "react";
import { motion } from "motion/react";
import { Building2, Heart, ShieldCheck, Activity, Users } from "lucide-react";

export const TrustedPartners: React.FC = () => {

  const categories = [
    { title: "Healthcare Clinics", icon: Building2 },
    { title: "Wellness Centers", icon: Heart },
    { title: "Pharmacies", icon: ShieldCheck },
    { title: "Diagnostic Labs", icon: Activity },
    { title: "Senior Homes", icon: Users },
  ];

  return (
    <section className="pt-1 pb-1 bg-[#f0f9ff]">

      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-10">

          <h2 className="text-4xl font-black text-[#002B45] mb-2">
            Trusted Partners
          </h2>

          <p className="text-gray-600 font-medium">
            Organizations that accept SEVA Card
          </p>

        </div>

        {/* Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">

          {categories.map((cat, i) => {

            const Icon = cat.icon;

            return (
              <motion.div
                key={i}
                whileHover={{ y: -6 }}
                className="bg-white p-6 rounded-[2rem] border border-gray-200 flex flex-col items-center text-center space-y-4 shadow-sm hover:shadow-md transition-all"
              >

                <div className="w-12 h-12 bg-[#0194da]/10 rounded-xl flex items-center justify-center">

                  <Icon className="w-6 h-6 text-[#0194da]" />

                </div>

                <h3 className="text-sm font-extrabold text-[#002B45]">
                  {cat.title}
                </h3>

              </motion.div>
            );
          })}

        </div>

      </div>

    </section>
  );
};
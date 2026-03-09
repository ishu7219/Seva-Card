import React from "react";
import { motion } from "motion/react";
import { Users, ScanLine, LayoutDashboard } from "lucide-react";

export const HowItWorks: React.FC = () => {

  const steps = [
    {
      icon: Users,
      title: "Register",
      desc: "Quick registration using your basic details and mobile number."
    },
    {
      icon: ScanLine,
      title: "Digital Card",
      desc: "Get your digital SEVA card with QR code instantly."
    },
    {
      icon: LayoutDashboard,
      title: "Access Services",
      desc: "Partners scan your QR to verify membership instantly."
    }
  ];

  return (
    <section className="bg-[#f0f9ff] pt-5 py-5">

      <div className="max-w-7xl mx-auto px-8 space-y-10">

        <h2 className="text-4xl font-black text-[#002B45] text-center">
          How It Works
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {steps.map((step, i) => {

            const Icon = step.icon;

            return (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white p-10 rounded-[2rem] border border-gray-200 text-center space-y-6 shadow-sm"
              >

                <div className="w-16 h-16 bg-[#0194da]/10 rounded-2xl flex items-center justify-center mx-auto">
                  <Icon className="w-8 h-8 text-[#0194da]" />
                </div>

                <h3 className="text-2xl font-black text-[#002B45]">
                  {step.title}
                </h3>

                <p className="text-gray-600 text-sm">
                  {step.desc}
                </p>

              </motion.div>
            );
          })}

        </div>

      </div>

    </section>
  );
};
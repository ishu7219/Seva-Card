import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PartnerOrganizations } from './PartnerOrganizations';
import { TrustedPartners } from './TrustedPartners';
import { HowItWorks } from "./HowItWorks";

export const Registration: React.FC = () => {

  return (
    <div className="space-y-20 pb-20">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-white border-x border-b border-gray-200 rounded-b-[6rem] md:rounded-b-[10rem] py-12 md:py-24 w-full shadow-sm">

        <div className="max-w-7xl mx-auto px-4 md:px-8">

          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* LEFT CONTENT */}
            <div className="space-y-8">

              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-block px-4 py-1 border border-[#0194da]/40 rounded-full text-[#0194da] text-[10px] font-bold uppercase tracking-widest"
              >
                SEVA Card Ecosystem
              </motion.div>

              <div className="space-y-6">

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-5xl md:text-7xl font-serif text-[#002B45] leading-[1.1]"
                >
                  One Card,
                  <br />
                  <span className="italic text-[#0194da]">
                    Infinite Service
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-lg text-gray-600 max-w-xl"
                >
                  The SEVA Card is your digital identity for selfless service.
                  Register once and access healthcare, wellness and community
                  services across trusted partners.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col sm:flex-row gap-4 pt-4"
                >

                  <Link
                    to="/apply"
                    className="px-10 py-4 bg-[#002B45] text-white rounded-full font-bold flex items-center gap-2 hover:bg-[#001a2b]"
                  >
                    Get Your Card
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <Link
                    to="/login"
                    className="px-10 py-4 bg-white text-[#0194da] border border-[#0194da]/30 rounded-full font-bold hover:bg-[#0194da]/5"
                  >
                    Partner Portal
                  </Link>

                </motion.div>
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative"
            >

              <div className="rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">

                <img
                  src="/Seniors-Aging-in-Place.jpg"
                  alt="Seniors serving community"
                  className="w-full h-full object-cover aspect-[4/3]"
                />

              </div>

            </motion.div>

          </div>
        </div>
      </section>

      {/* HOW IT WORKS COMPONENT */}
      <HowItWorks />

      {/* PARTNER ORGANIZATIONS */}
      <PartnerOrganizations />

      {/* TRUSTED PARTNERS */}
      <TrustedPartners />

    </div>
  );
};
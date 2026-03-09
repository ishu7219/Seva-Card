import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {

  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-all">

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-8 py-6 flex items-center justify-between text-left"
      >
        <span className="text-lg font-bold text-[#002B45]">
          {question}
        </span>

        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronDown className="w-5 h-5 text-gray-500" />
        </motion.div>

      </button>

      <AnimatePresence>

        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >

            <div className="px-8 pb-6 text-gray-600 font-medium leading-relaxed">
              {answer}
            </div>

          </motion.div>
        )}

      </AnimatePresence>

    </div>
  );
};

export const FAQ: React.FC = () => {

  const faqs = [
    {
      question: "Who can apply for a SEVA Card?",
      answer:
        "The SEVA Card is exclusively for senior citizens aged 60 and above. It provides access to benefits and discounts across partner services."
    },
    {
      question: "Is the SEVA Card free?",
      answer:
        "Yes, the basic SEVA Card registration is free. Some premium partner services may include additional charges."
    },
    {
      question: "How long is the membership valid?",
      answer:
        "The SEVA Card membership is valid for one year. You will receive a renewal reminder before expiration."
    },
    {
      question: "How do I use my SEVA Card?",
      answer:
        "Simply show your digital card at partner locations. They will scan the QR code to verify your membership."
    },
    {
      question: "What if I lose my phone?",
      answer:
        "You can log in from any device using your registered mobile number and access your digital card."
    }
  ];

  return (
    <div className="max-w-4xl mx-auto py-16 px-4">

      {/* Header */}
      <div className="text-center mb-16">

        <div className="inline-flex items-center justify-center w-16 h-16 bg-[#0194da]/10 rounded-3xl mb-6">
          <HelpCircle className="w-8 h-8 text-[#0194da]" />
        </div>

        <h1 className="text-5xl font-black text-[#002B45] mb-4">
          Frequently Asked Questions
        </h1>

        <p className="text-xl text-gray-600">
          Everything you need to know about the SEVA Card ecosystem.
        </p>

      </div>

      {/* FAQ List */}
      <div className="space-y-4">

        {faqs.map((faq, index) => (

          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >

            <FAQItem
              question={faq.question}
              answer={faq.answer}
            />

          </motion.div>

        ))}

      </div>

      {/* Support Section */}
      <div className="mt-20 p-10 bg-[#002B45] rounded-[3rem] text-center text-white relative overflow-hidden">

        <div className="relative z-10">

          <h3 className="text-2xl font-extrabold mb-4">
            Still have questions?
          </h3>

          <p className="text-white/70 mb-8">
            Our support team is here to help you.
          </p>

          <button className="px-8 py-4 bg-[#0194da] text-white rounded-full font-bold hover:bg-white hover:text-[#002B45] transition-all shadow-xl">
            Contact Support
          </button>

        </div>

        <HelpCircle className="absolute -right-10 -bottom-10 w-64 h-64 text-white/5" />

      </div>

    </div>
  );
};
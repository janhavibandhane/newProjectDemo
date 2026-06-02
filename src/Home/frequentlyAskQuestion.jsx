import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function FrequentlyAskQuestion() {
  const faqs = [
    {
      question: "Who should attend this program?",
      answer:
        "This program is designed for Project Managers, Program Managers, PMO Leaders, Agile Coaches, Scrum Masters, Product Managers, Operations Professionals, and anyone looking to leverage AI in project management.",
    },
    {
      question: "Do I need a technical or coding background to join?",
      answer:
        "No. This course is designed for business and project professionals. No prior coding or technical expertise is required.",
    },
    {
      question: "Will the sessions be live or recorded?",
      answer:
        "The program includes instructor-led live sessions along with recorded content that you can revisit anytime.",
    },
    {
      question: "What will I learn in this program?",
      answer:
        "You will learn AI fundamentals, prompt engineering, AI-powered project workflows, governance frameworks, automation strategies, and practical AI applications for project management.",
    },
    {
      question: "Will I receive a certificate after completion?",
      answer:
        "Yes. Upon successful completion of the program, you will receive an official completion certificate.",
    },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative overflow-hidden bg-black py-20 md:py-28">
      {/* Premium Dark Blue Glow - Lower Right */}
      <div
        className="absolute right-[-320px] top-[65%] -translate-y-1/2"
        style={{
          width: "1000px",
          height: "1000px",
          background:
            "radial-gradient(circle, rgba(0,25,110,0.85) 0%, rgba(0,18,80,0.65) 25%, rgba(0,12,50,0.35) 50%, rgba(0,8,30,0.15) 65%, transparent 82%)",
          filter: "blur(220px)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[900px] px-6">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="
            mb-10
            md:mb-14
            text-center
            text-[32px]
            sm:text-[44px]
            md:text-[60px]
            font-light
            tracking-[-1px]
            sm:tracking-[-2px]
            text-white
          "
        >
          Frequently Asked Questions (FAQs)
        </motion.h2>

        {/* FAQ List */}
        <div className="space-y-5">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="
                  overflow-hidden
                  rounded-[22px]
                  bg-[#0D0D0D]
                  border
                  border-[#1A1A1A]
                  transition-all
                  duration-300
                "
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="
                    flex
                    w-full
                    items-center
                    justify-between
                    px-6
                    sm:px-8
                    py-5
                    sm:py-7
                    text-left
                  "
                >
                  <span className="text-[16px] sm:text-[20px] font-medium text-white pr-4">
                    {index + 1}. {faq.question}
                  </span>

                  {isOpen ? (
                    <Minus
                      size={20}
                      className="flex-shrink-0 text-[#B5B5B5]"
                    />
                  ) : (
                    <Plus
                      size={20}
                      className="flex-shrink-0 text-[#B5B5B5]"
                    />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 sm:px-8 pb-5 sm:pb-7">
                        <p className="text-[14px] sm:text-[16px] leading-7 sm:leading-8 text-[#CFCFCF]">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
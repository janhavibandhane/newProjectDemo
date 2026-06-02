import { motion } from "framer-motion";

export default function WhatYouWillLearn() {
  const learnItems = [
    "Applying AI across the project lifecycle",
    "Using Generative AI for project planning, communication, and reporting",
    "Building prompt-driven workflows for PM efficiency",
    "Automating repetitive PM tasks using no-code AI tools",
    "Improving project decisions with AI-powered insights",
    "Evaluating AI readiness across teams and functions",
    "Measuring ROI and governing AI initiatives effectively",
  ];

  return (
    <section className="relative overflow-hidden bg-black py-20 md:py-28">
      {/* Background Glow */}
      <div className="absolute right-[-150px] top-1/2 -translate-y-1/2 h-[500px] w-[700px] rounded-full bg-[#0055FE]/25 blur-[180px]" />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-10 md:px-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="
            overflow-hidden
            rounded-[24px]
            border
            border-white/10
            bg-gradient-to-r
            from-[#0A0A0A]
            via-[#111111]
            to-[#102C78]
            shadow-[0_0_30px_rgba(0,85,254,0.08)]
          "
        >
          <div className="grid lg:grid-cols-[360px_1fr]">
            {/* Left Image */}
            <div className="h-full">
              <img
                src="/Images/image.png"
                alt="What You'll Learn"
                className="h-full min-h-[240px] sm:min-h-[360px] lg:min-h-[420px] w-full object-cover"
              />
            </div>

            {/* Right Content */}
            <div className="ml-0 lg:ml-6 px-6 sm:px-10 py-8 lg:px-12 lg:py-8">
              <h2 className="mb-6 text-[26px] sm:text-[32px] md:text-[38px] font-medium tracking-[-1px] text-white">
                What You'll Learn:
              </h2>

              <ul className="space-y-3">
                {learnItems.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-[16px] sm:text-[18px] leading-[1.5] text-[#EAEAEA]"
                  >
                    <span className="mt-[2px] text-[#0055FE]">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                className="
                  mt-8
                  h-[50px]
                  min-w-[170px]
                  rounded-xl
                  bg-white
                  px-8
                  text-sm
                  font-medium
                  text-black
                  transition-all
                  duration-300
                  hover:bg-gray-100
                "
              >
                Download Brochure
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
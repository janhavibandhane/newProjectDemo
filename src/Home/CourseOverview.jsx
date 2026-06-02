import { motion } from "framer-motion";

export default function CourseOverview() {
  return (
    <section className="relative overflow-hidden bg-black py-20 md:py-32">
      {/* Left Side Blue Glow Only */}
      {/* Left Center Blue Glow */}
      <div
        className="absolute left-[-350px] top-1/2 -translate-y-1/2"
        style={{
          width: "1000px",
          height: "600px",
          background:
            "radial-gradient(circle, rgba(0,85,254,0.45) 0%, rgba(0,85,254,0.25) 30%, rgba(0,85,254,0.08) 55%, transparent 75%)",
          filter: "blur(120px)",
        }}
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-10 md:px-24">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-10 md:mb-20 text-center text-[36px] sm:text-[48px] md:text-[60px] font-light tracking-[-1px] sm:tracking-[-2px] text-white"
        >
          Course Overview
        </motion.h2>

        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-[620px]"
          >
            <p className="text-[16px] sm:text-[18px] leading-[1.8] text-[#E7E7E7]">
              <span className="text-[#D4A843] font-medium">
                AI for Modern Project Managers
              </span>{" "}
              is a practical, instructor-led training program designed by the
              United States Artificial Intelligence Institute (USAII®), for
              project managers, program managers, PMO leaders, delivery heads,
              and transformation professionals who want to use AI to improve
              project outcomes and lead AI-enabled initiatives with confidence.
            </p>

            <p className="mt-6 md:mt-12 text-[16px] sm:text-[18px] leading-[1.8] text-[#E7E7E7]">
              This immersive learning experience combines live expert-led
              instruction with recorded modules, practical exercises, and
              real-world AI applications tailored to project management
              workflows.
            </p>
          </motion.div>

          {/* Right Video/Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="h-[200px] sm:h-[250px] w-full max-w-[420px] rounded-xl bg-[#D9D9D9]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
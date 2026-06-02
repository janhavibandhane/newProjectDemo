import { motion } from "framer-motion";

export default function InstructorSection() {
  return (
    <section className="relative overflow-hidden bg-black py-16 md:py-24">
      {/* Left Blue Glow */}
      <div
        className="absolute left-[-300px] top-1/2 -translate-y-1/2"
        style={{
          width: "900px",
          height: "900px",
          background:
            "radial-gradient(circle, rgba(0,45,180,0.75) 0%, rgba(0,30,120,0.45) 30%, rgba(0,15,60,0.15) 60%, transparent 80%)",
          filter: "blur(180px)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6">
        {/* Top Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-[32px] sm:text-[44px] md:text-[60px] font-light tracking-[-1px] sm:tracking-[-2px] text-white">
            What Makes This Course Different?
          </h2>

          <p className="mt-5 text-[18px] sm:text-[22px] md:text-[26px] font-medium text-[#D4A843]">
            Practical. Strategic. Immediately Applicable.
          </p>

          <p className="mx-auto mt-6 max-w-[900px] text-[16px] sm:text-[18px] md:text-[22px] leading-[1.7] text-[#EAEAEA]">
            This is not a theoretical AI course.
            <br />
            It is designed specifically for project professionals who need to
            apply AI in real delivery environments—without writing code, without
            technical complexity, and without vague theory.
          </p>
        </motion.div>

        {/* Instructor Badge */}
        <div className="mt-16 flex justify-center">
          <div
            className="
              flex
              items-center
              gap-2
              rounded-full
              border
              border-[#1E2E5E]
              bg-[#0B0F1A]
              px-6
              py-2
            "
          >
            <span className="h-2 w-2 rounded-full bg-white" />
            <span className="text-sm text-white">Instructor</span>
          </div>
        </div>

        {/* Instructor Heading */}
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-8 text-center text-[32px] sm:text-[44px] md:text-[58px] font-light text-white"
        >
          Meet Your Instructor
        </motion.h3>

        {/* Instructor Section */}
        <div className="mt-12 grid items-center gap-10 lg:gap-14 lg:grid-cols-2">
          {/* Instructor Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex justify-center lg:justify-start w-full"
          >
            <div
              className="
                relative
                h-[380px]
                sm:h-[460px]
                w-full
                max-w-[420px]
                overflow-hidden
                rounded-[26px]
                border
                border-[#2B3D6E]
                bg-[#D9D9D9]
                shadow-[0_0_40px_rgba(0,85,254,0.12)]
              "
            >
              <img src="/Images/img.png" alt="Project Image" className="w-full h-full object-cover" />

              {/* Name Overlay */}
              <div
                className="
                  absolute
                  bottom-4
                  left-4
                  right-4
                  rounded-2xl
                  bg-[#05070D]/95
                  px-5
                  py-4
                  backdrop-blur-md
                "
              >
                <h4 className="text-[18px] font-medium text-white">
                  Malaya A Upadhaya
                </h4>

                <p className="mt-1 text-sm text-[#A8A8A8]">
                  Chief Growth Officer, SalesChoice Inc,
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-[16px] sm:text-[18px] md:text-[20px] leading-[1.8] sm:leading-[2] text-[#EAEAEA]">
              <span className="text-[#D4A843]">Malay Upadhyay</span> is a
              globally recognized AI transformation expert, author, and
              instructor with the United States Artificial Intelligence
              Institute (USAII®). He has led AI initiatives across healthcare,
              telecom, logistics, and SaaS industries, contributed to European
              AI policy discussions, and specializes in AI automation, business
              transformation, and AI-driven operational leadership.
            </p>

            <button
              className="
                mt-10
                h-[54px]
                min-w-[160px]
                rounded-xl
                bg-gradient-to-b
                from-[#0066FF]
                via-[#4B6BFF]
                to-[#8B5CF6]
                px-8
                text-sm
                font-medium
                text-white
                shadow-[0_0_25px_rgba(0,85,254,0.45)]
                transition-all
                duration-300
                hover:scale-[1.02]
              "
            >
              View More
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

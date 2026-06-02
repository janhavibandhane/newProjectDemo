import { GrUserManager } from "react-icons/gr";
import { BsPersonFillGear } from "react-icons/bs";
import { FaUsers } from "react-icons/fa";
import { MdSupportAgent } from "react-icons/md";
import { GiBullseye } from "react-icons/gi";
import { motion } from "framer-motion";

export default function WhoShouldAttend() {
  const attendees = [
    {
      title: "Project Managers, Program Managers, Delivery Managers",
      icon: GrUserManager,
    },
    {
      title: "PMO Leaders, Transformation Leaders",
      icon: BsPersonFillGear,
    },
    {
      title: "Agile Coaches & Scrum Masters",
      icon: FaUsers,
    },
    {
      title: "Product & Operations Professionals",
      icon: MdSupportAgent,
    },
    {
      title: "Consultants driving AI-led change",
      icon: GiBullseye,
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="relative bg-black py-20 md:py-28 overflow-hidden">
      {/* Right Center Blue Glow */}
      <div
        className="absolute right-[-300px] top-1/2 -translate-y-1/2"
        style={{
          width: "900px",
          height: "900px",
          background:
            "radial-gradient(circle, rgba(0,85,254,0.45) 0%, rgba(0,85,254,0.22) 35%, rgba(0,85,254,0.08) 55%, transparent 75%)",
          filter: "blur(140px)",
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6">
        {/* Heading */}
        <div className="text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="
              text-[32px]
              sm:text-[44px]
              md:text-[54px]
              font-light tracking-[-1px]
              sm:tracking-[-2px]
              bg-gradient-to-r
              from-[#FFFFFF]
              via-[#DADADA]
              to-[#8B8B8B]
              bg-clip-text
              text-transparent
            "
          >
            Who Should Attend?
          </motion.h2>

          <p className="text-[#F2C94C] text-[18px] sm:text-[24px] mt-3">
            This course is ideal for:
          </p>
        </div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="mt-16 flex flex-col items-center gap-8"
        >
          {/* First Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center w-full max-w-[800px]">
            {attendees.slice(0, 3).map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  className="
                    w-[240px]
                    h-[140px]
                    rounded-[20px]
                    bg-[#101010]
                    border
                    border-[#1C1C1C]
                    shadow-[0_0_20px_rgba(0,85,254,0.05)]
                    flex
                    flex-col
                    items-center
                    justify-center
                    text-center
                    px-5
                    transition-all
                    duration-300
                    hover:border-[#0055FE]/40
                    hover:shadow-[0_0_30px_rgba(0,85,254,0.12)]
                  "
                >
                  <Icon className="text-[#4B8CFF] text-[28px] mb-4" />
                  <p className="text-white text-[15px] leading-6">
                    {item.title}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Second Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center w-full max-w-[530px]">
            {attendees.slice(3).map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  className="
                    w-[240px]
                    h-[140px]
                    rounded-[20px]
                    bg-[#101010]
                    border
                    border-[#1C1C1C]
                    shadow-[0_0_20px_rgba(0,85,254,0.05)]
                    flex
                    flex-col
                    items-center
                    justify-center
                    text-center
                    px-5
                    transition-all
                    duration-300
                    hover:border-[#0055FE]/40
                    hover:shadow-[0_0_30px_rgba(0,85,254,0.12)]
                  "
                >
                  <Icon className="text-[#4B8CFF] text-[28px] mb-4" />
                  <p className="text-white text-[15px] leading-6">
                    {item.title}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Bottom Text */}
        <div className="text-center mt-16">
          <p className="text-white text-[20px] sm:text-[26px] md:text-[32px] font-medium">
            No deep technical background is required
          </p>

          <button
            className="
              mt-8
              h-[58px]
              px-14
              rounded-xl
              text-white
              font-medium
              bg-gradient-to-b
              from-[#0066FF]
              via-[#4B6BFF]
              to-[#8B5CF6]
              shadow-[0_0_30px_rgba(0,85,254,0.45)]
              transition-all
              duration-300
              hover:scale-[1.02]
            "
          >
            Enroll Now
          </button>
        </div>
      </div>
    </section>
  );
}
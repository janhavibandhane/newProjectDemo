import { motion } from "framer-motion";

export default function BenifitesOfTheCourse() {
  const benefits = [
    {
      title: "Improve Project Efficiency with AI",
      description:
        "Use AI Tools To Automate Repetitive Tasks Such As Meeting Summaries, Status Reporting, Risk Logs, Task Updates, And Stakeholder Communication.",
    },
    {
      title: "Master Prompt Engineering for PM Workflows",
      description:
        "Develop Practical Prompting Skills To Generate Faster, Smarter, And More Accurate Project Outputs Using Generative AI Tools.",
    },
    {
      title: "Build AI-Powered Project Workflows",
      description:
        "Learn How To Create No-Code AI Automations And Agentic Workflows That Improve Execution Speed And Operational Productivity.",
    },
    {
      title: "Make Better Strategic Decisions",
      description:
        "Leverage AI Insights, Forecasting, And Data-Driven Frameworks To Improve Planning, Prioritization, And Project Outcomes.",
    },
    {
      title: "Learn AI Governance & Risk Management",
      description:
        "Understand How To Evaluate AI Risks, Establish Governance Frameworks, And Drive Responsible AI Adoption Within Projects And Organizations.",
    },
    {
      title: "Earn a USAII Completion Certificate",
      description:
        "Receive An Official Completion Certificate From USAII® Validating Your Participation And Practical Understanding Of AI In Project Management.",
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
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="relative overflow-hidden bg-black py-20 md:py-24 px-6">
      {/* Dark Blue Left Glow */}
      <div
        className="absolute left-[-250px] top-1/2 -translate-y-1/2"
        style={{
          width: "850px",
          height: "850px",
          background:
            "radial-gradient(circle, rgba(0,45,180,0.55) 0%, rgba(0,35,140,0.35) 30%, rgba(0,20,80,0.15) 55%, transparent 75%)",
          filter: "blur(160px)",
        }}
      />

      <div className="relative z-10 max-w-[1180px] mx-auto">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center text-white text-[32px] sm:text-[48px] md:text-[64px] font-light tracking-[-1px] sm:tracking-[-2px] mb-10 md:mb-14"
        >
          Benefits of the Course
        </motion.h2>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid lg:grid-cols-3 md:grid-cols-2 gap-8"
        >
          {benefits.map((item, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="
                min-h-[265px]
                rounded-[22px]
                bg-gradient-to-r
                from-[#111111]
                to-[#151515]
                border
                border-[#2B2B2B]
                px-8
                py-7
                transition-all
                duration-300
                hover:border-[#0057FF]/40
              "
            >
              <img
                src={`/Images/ico1${index + 1}.png`}
                alt={`Benefit icon ${index + 1}`}
                className="w-[100px] h-[100px] rounded-xl object-cover"
              />

              {/* Title */}
              <h3
                className="
                  mt-6
                  text-[#0057FF]
                  text-[18px]
                  font-medium
                  leading-[1.4]
                "
              >
                {item.title}
              </h3>

              {/* Description */}
              <p
                className="
                  mt-4
                  text-white
                  text-[14px]
                  leading-[1.35]
                "
              >
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <div className="flex justify-center mt-12">
          <button
            className="
              h-[52px]
              min-w-[180px]
              rounded-xl
              bg-gradient-to-b
              from-[#0066FF]
              via-[#4B6BFF]
              to-[#8B5CF6]
              text-white
              text-sm
              font-medium
              shadow-[0_0_25px_rgba(0,85,254,0.45)]
              transition-all
              duration-300
              hover:scale-[1.03]
            "
          >
            Enroll Now
          </button>
        </div>
      </div>
    </section>
  );
}
import { GoDotFill } from "react-icons/go";
export default function CourseTakeaways() {
  const cards = [
    {
      badge: "Live Session: May 30, 2026",
      title: "Understanding AI in the Project Management Office (PMO)",
      description:
        "Learn how AI is transforming the PMO and what it means for the future of project leadership.",
      learning: [
        "Why AI matters for Project Managers today",
        "Key AI capabilities: Sense, Understand, Act, Learn",
        "Types of AI: Machine Learning to Agentic AI",
        "AI use cases across the project lifecycle",
        "The '10x Project Leader': AI-era skills and mindset",
      ],
      activities: [
        "Identify AI use cases in your PM workflow",
        "Turn operational pain points into AI opportunities",
        "Map AI solutions to project challenges",
      ],
    },
    {
      badge: "Live Session: May 31, 2026",
      title: "Applying & Leading with AI in Projects",
      description:
        "Learn how to implement, govern, and scale AI within project environments.",
      learning: [
        "Why AI projects fail: The 80% trap",
        "The TUSCANE Framework for data quality",
        "Build vs. Buy: Strategic AI decisions",
        "Measuring AI success and ROI",
        "AI governance, risk, and policy in projects",
        "Building your AI PM strategy",
      ],
      activities: [
        "Assess AI readiness using TUSCANE",
        "Draft an internal AI rollout plan",
        "Define success metrics for AI initiatives",
      ],
    },
    {
      badge: "Recorded Sessions",
      title: "Prompting & Automation for Project Management",
      description:
        "Build practical AI workflows to automate repetitive project tasks and improve execution speed.",
      learning: [
        "Prompt engineering for Project Managers",
        "Prompt templates, iteration, trials, and merging",
        "Prompt use cases from initiation to closure",
        "What is Agentic AI?",
      ],
    },
  ];

  return (
    <section className="relative overflow-hidden bg-black py-24">
      {/* Upper Left Blue Glow */}
      <div
        className="absolute -left-[250px] top-60"
        style={{
          width: "750px",
          height: "750px",
          background:
            "radial-gradient(circle, rgba(0,85,254,0.45) 0%, rgba(0,85,254,0.22) 35%, rgba(0,85,254,0.08) 55%, transparent 75%)",
          filter: "blur(140px)",
        }}
      />

      {/* Lower Right Blue Glow */}
      <div
        className="absolute -right-[250px] bottom-20"
        style={{
          width: "750px",
          height: "750px",
          background:
            "radial-gradient(circle, rgba(0,85,254,0.40) 0%, rgba(0,85,254,0.18) 35%, rgba(0,85,254,0.06) 55%, transparent 75%)",
          filter: "blur(140px)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Heading */}
        <div className="mb-16 text-center">
         

          <h2 className="text-[54px] font-light tracking-tight text-white md:text-5xl">
            Course Takeaways
          </h2>

          <p className="mt-3 text-sm font-medium text-yellow-400">
            Live Session: May 30, 2026
          </p>
        </div>

        {/* Top Cards */}
        <div className="grid gap-8 md:grid-cols-2">
          {cards.slice(0, 2).map((card, index) => (
            <Card key={index} {...card} />
          ))}
        </div>

        {/* Bottom Card */}
        <div className="mt-8 flex justify-center">
          <div className="w-full max-w-[520px]">
            <Card {...cards[2]} />
          </div>
        </div>

        {/* Button */}
        <div className="mt-10 flex justify-center">
          <button
            className="
              rounded-lg
              bg-white
              px-8
              py-3
              text-sm
              font-medium
              text-black
              transition-all
              hover:scale-105
              hover:bg-gray-100
            "
          >
            Download Program Curriculum
          </button>
        </div>
      </div>
    </section>
  );
}

function Card({
  badge,
  title,
  description,
  learning,
  activities,
}) {
  return (
    <div
      className="
        relative
        overflow-hidden
        rounded-2xl
        border
        border-white/10
        bg-gradient-to-br
        from-white/[0.06]
        to-white/[0.02]
        backdrop-blur-xl
        shadow-[0_0_50px_rgba(59,130,246,0.12)]
        transition-all
        duration-300
        hover:border-blue-500/30
        hover:shadow-[0_0_60px_rgba(59,130,246,0.2)]
      "
    >
      {/* Grid Overlay */}
      <div
        className="
          absolute inset-0 opacity-[0.08]
          [background-image:linear-gradient(rgba(255,255,255,0.35)_2px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.35)_1px,transparent_1px)]
          [background-size:50px_50px]
        "
      />

      {/* Soft Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-transparent" />

      <div className="relative p-7">
        <span className="inline-flex items-center  rounded-xl border border-blue-500/20 bg-blue-500/10 px-3 py-2 text-xs text-blue-400">
          <GoDotFill  className="mr-2" />{badge}
        </span>

        <h3 className="mt-5 text-2xl font-semibold leading-tight text-white">
          {title}
        </h3>

        <p className="mt-4 text-sm leading-relaxed text-gray-400">
          {description}
        </p>

        <h4 className="mt-6 text-xl font-semibold text-white">
          Key Learning Areas:
        </h4>

        <ul className="mt-3 space-y-4 text-sm text-gray-300">
          {learning.map((item, i) => (
            <li key={i} className="flex items-start gap-2 group">
              <span className="text-yellow-500 mt-0.5 transition-transform duration-200 group-hover:translate-x-1">
                ➤
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {activities && (
          <>
            <h4 className="mt-6 text-xl font-semibold text-white">
              Hands-On Activities
            </h4>

            <ul className="mt-3 space-y-3 text-sm text-gray-300">
              {activities.map((item, i) => (
                <li key={i} className="flex items-start gap-2 group">
                  <span className="text-blue-400 mt-0.5 transition-transform duration-200 group-hover:translate-x-1">
                    ▶
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
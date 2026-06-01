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
    <section className="relative bg-[#050505] py-24 overflow-hidden">
      {/* Right Glow */}
      <div
        className="absolute top-0 right-0 w-[700px] h-[700px]"
        style={{
          background:
            "radial-gradient(circle, rgba(0,85,254,0.35) 0%, rgba(0,85,254,0) 70%)",
        }}
      />

      <div className="relative max-w-[1440px] mx-auto px-10">
        <div className="overflow-hidden rounded-[24px] border border-white/10 bg-gradient-to-r from-[#0A0A0A] via-[#101010] to-[#0D245A]">
          <div className="grid lg:grid-cols-[380px_1fr]">
            {/* Left Image */}
            <div className="h-full">
              <img
                src="/images/learn-section.jpg"
                alt="What You'll Learn"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Right Content */}
            <div className="p-12 lg:p-16">
              <h2 className="text-white text-[56px] font-medium leading-none mb-8">
                What You'll Learn:
              </h2>

              <ul className="space-y-2">
                {learnItems.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-white text-[22px] leading-[1.6]"
                  >
                    <span className="text-[#0055FE] mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button className="mt-10 h-[58px] px-10 rounded-lg bg-white text-black font-medium hover:bg-gray-100 transition">
                Download Brochure
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
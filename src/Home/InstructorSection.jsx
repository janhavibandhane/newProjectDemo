
export default function InstructorSection() {
  return (
    <section className="relative bg-[#050505] py-24 overflow-hidden">
      {/* Left Glow */}
      <div
        className="absolute left-0 top-0 w-[700px] h-[700px]"
        style={{
          background:
            "radial-gradient(circle, rgba(0,85,254,0.35) 0%, rgba(0,85,254,0) 70%)",
        }}
      />

      <div className="relative max-w-[1440px] mx-auto px-16">
        {/* Top Content */}
        <div className="text-center">
          <h2 className="text-[56px] text-white font-medium">
            What Makes This Course Different?
          </h2>

          <p className="text-[#D4A843] text-[24px] mt-6 font-medium">
            Practical. Strategic. Immediately Applicable.
          </p>

          <p className="text-white text-[22px] leading-[1.8] mt-6 max-w-[900px] mx-auto">
            This is not a theoretical AI course.
            <br />
            It is designed specifically for project professionals who need to
            apply AI in real delivery environments—without writing code,
            without technical complexity, and without vague theory.
          </p>

          <div className="inline-flex items-center px-6 py-2 mt-10 rounded-lg bg-[#171717] border border-white/10">
            <span className="text-[#0055FE] mr-2">•</span>
            <span className="text-white">Instructor</span>
          </div>
        </div>

        {/* Instructor Section */}
        <div className="mt-20">
          <h2 className="text-center text-[56px] text-white font-medium mb-16">
            Meet Your Instructor
          </h2>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Instructor Card */}
            <div className="max-w-[420px]">
              <div className="overflow-hidden rounded-[24px] border border-white/10 bg-[#171717] shadow-lg">
                <img
                  src=""
                  alt="Instructor"
                  className="w-full h-[420px] object-cover"
                />

                <div className="p-6 bg-[#050505]">
                  <h3 className="text-white text-[32px] font-medium">
                    Malaya A Upadhaya
                  </h3>

                  <p className="text-gray-400 mt-2">
                    Chief Growth Officer, SalesChoice Inc.
                  </p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div>
              <p className="text-[22px] leading-[1.9] text-white">
                <span className="text-[#D4A843] font-medium">
                  Malay Upadhyay
                </span>{" "}
                is a globally recognized AI transformation expert, author, and
                instructor with the United States Artificial Intelligence
                Institute (USAII®). He has led AI initiatives across healthcare,
                telecom, logistics, and SaaS industries, contributed to European
                AI policy discussions, and specializes in AI automation,
                business transformation, and AI-driven operational leadership.
              </p>

              <button className="mt-10 px-10 h-[58px] rounded-lg bg-gradient-to-b from-[#0055FE] to-[#8059E3] text-white font-medium">
                View More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
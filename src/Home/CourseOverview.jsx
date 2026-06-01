export default function CourseOverview() {
  return (
    <section className="relative bg-[#050505] overflow-hidden py-24">
      {/* Left Glow */}
      <div className="absolute left-0 top-0 h-full w-[400px] bg-[#0055FE]/30 blur-[150px]" />

      {/* Bottom Right Glow */}
      <div className="absolute bottom-0 right-0 h-[200px] w-[400px] bg-[#0055FE]/20 blur-[120px]" />

      <div className="relative max-w-[1440px] mx-auto px-8 lg:px-16">
        {/* Heading */}
        <h2 className="text-center text-white text-[56px] font-medium mb-16">
          Course Overview
        </h2>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <p className="text-[22px] leading-[1.8] text-white">
              <span className="text-[#D4A843]">
                AI for Modern Project Managers
              </span>{" "}
              is a practical, instructor-led training program designed by the
              United States Artificial Intelligence Institute (USAII®), for
              project managers, program managers, PMO leaders, delivery heads,
              and transformation professionals who want to use AI to improve
              project outcomes and lead AI-enabled initiatives with confidence.
            </p>

            <p className="text-[22px] leading-[1.8] text-white mt-10">
              This immersive learning experience combines live expert-led
              instruction with recorded modules, practical exercises, and
              real-world AI applications tailored to project management
              workflows.
            </p>
          </div>

          {/* Right Video/Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-[520px] h-[320px] rounded-xl bg-[#D9D9D9]" />
          </div>
        </div>
      </div>
    </section>
  );
}
export default function CourseOverview() {
  return (
    <section className="relative overflow-hidden bg-black py-28">
      {/* Left Side Blue Glow Only */}
      <div
        className="absolute left-[-350px] top-1/2 -translate-y-1/2"
        style={{
          width: "900px",
          height: "900px",
          background:
            "radial-gradient(circle, rgba(0,85,254,0.45) 0%, rgba(0,85,254,0.25) 30%, rgba(0,85,254,0.08) 55%, transparent 75%)",
          filter: "blur(120px)",
        }}
      />

      <div className="relative mx-auto max-w-[1440px] px-24">
        {/* Heading */}
        <h2 className="mb-20 text-center text-[52px] font-medium tracking-[-2px] text-white">
          Course Overview
        </h2>

        <div className="grid items-center gap-20 lg:grid-cols-2">
          {/* Left Content */}
          <div className="max-w-[620px]">
            <p className="text-[18px] leading-[1.8] text-[#E7E7E7]">
              <span className="text-[#D4A843]">
                AI for Modern Project Managers
              </span>{" "}
              is a practical, instructor-led training program designed by the
              United States Artificial Intelligence Institute (USAII®), for
              project managers, program managers, PMO leaders, delivery heads,
              and transformation professionals who want to use AI to improve
              project outcomes and lead AI-enabled initiatives with confidence.
            </p>

            <p className="mt-12 text-[18px] leading-[1.8] text-[#E7E7E7]">
              This immersive learning experience combines live expert-led
              instruction with recorded modules, practical exercises, and
              real-world AI applications tailored to project management
              workflows.
            </p>
          </div>

          {/* Right Video/Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="h-[250px] w-full max-w-[420px] rounded-xl bg-[#D9D9D9]" />
          </div>
        </div>
      </div>
    </section>
  );
}
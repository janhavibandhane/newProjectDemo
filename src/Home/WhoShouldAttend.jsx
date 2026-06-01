export default function WhoShouldAttend() {
  const attendees = [
    "Project Managers, Program Managers, Delivery Managers",
    "PMO Leaders, Transformation Leaders",
    "Agile Coaches & Scrum Masters",
    "Product & Operations Professionals",
    "Consultants driving AI-led change",
  ];

  return (
    <section className="relative bg-black py-28 overflow-hidden">
      {/* Middle Right Blue Glow */}
      <div
        className="absolute right-[-300px] top-1/2 -translate-y-1/2"
        style={{
          width: "850px",
          height: "850px",
          background:
            "radial-gradient(circle, rgba(0,85,254,0.45) 0%, rgba(0,85,254,0.22) 35%, rgba(0,85,254,0.08) 55%, transparent 75%)",
          filter: "blur(150px)",
        }}
      />

      {/* Background Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(
              circle at 90% 50%,
              rgba(0,85,254,0.18) 0%,
              rgba(0,85,254,0.08) 25%,
              transparent 60%
            ),
            linear-gradient(
              180deg,
              #030303 0%,
              #000000 100%
            )
          `,
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6">
        {/* Heading */}
        <div className="text-center">
          <h2
            className="
              text-[56px]
              font-semibold
              bg-gradient-to-r
              from-[#FFFFFF]
              via-[#DADADA]
              to-[#8B8B8B]
              bg-clip-text
              text-transparent
            "
          >
            Who Should Attend?
          </h2>

          <p className="text-[#F2C94C] text-[24px] mt-3">
            This course is ideal for:
          </p>
        </div>

        {/* Cards */}
        <div className="mt-16 flex flex-col items-center gap-8">
          {/* First Row */}
          <div className="grid md:grid-cols-3 gap-8">
            {attendees.slice(0, 3).map((item, index) => (
              <div
                key={index}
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
                <p className="text-white text-[15px] leading-6">
                  {item}
                </p>
              </div>
            ))}
          </div>

          {/* Second Row */}
          <div className="grid md:grid-cols-2 gap-8">
            {attendees.slice(3).map((item, index) => (
              <div
                key={index}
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
                <p className="text-white text-[15px] leading-6">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Text */}
        <div className="text-center mt-16">
          <p className="text-white text-[32px] font-medium">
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
              bg-gradient-to-r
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
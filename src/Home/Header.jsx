export default function Header() {
  return (
    <header className="relative min-h-screen overflow-hidden bg-black text-white">
      {/* Top Right Blue Glow */}
      <div
        className="
          absolute
          top-[-320px]
          right-[-180px]
          w-[950px]
          h-[950px]
          rounded-full
          bg-[#0055FE]
          opacity-35
          blur-[240px]
        "
      />

      {/* Secondary Glow */}
      <div
        className="
          absolute
          top-[20px]
          right-[50px]
          w-[700px]
          h-[700px]
          rounded-full
          bg-[#003DFF]
          opacity-25
          blur-[180px]
        "
      />

      {/* Background Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(
              circle at 90% 10%,
              rgba(0,85,254,0.40) 0%,
              rgba(0,85,254,0.20) 25%,
              rgba(0,85,254,0.08) 45%,
              transparent 70%
            ),
            linear-gradient(
              180deg,
              #000000 0%,
              #000000 100%
            )
          `,
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-24 py-24">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left Section */}
          <div>
            <h1
              className="
                text-[72px]
                leading-[82px]
                font-semibold
                tracking-[-3px]
                max-w-[650px]
                bg-gradient-to-r
                from-[#FFFFFF]
                via-[#DADADA]
                to-[#8B8B8B]
                bg-clip-text
                text-transparent
              "
            >
              AI for Modern
              <br />
              Project Managers
            </h1>

            <h2 className="text-[#F2C94C] text-[18px] font-medium mt-10">
              Instructor-Led Live + Recorded Sessions
            </h2>

            <p className="text-[18px] leading-[38px] text-[#E2E2E2] mt-2 max-w-[620px]">
              Lead AI-powered projects with confidence, speed, and strategic
              clarity.
            </p>

            <div className="mt-14">
              <h3 className="text-[#A8A8A8] text-[16px] mb-4">
                Next Available Date:
              </h3>

              <div
                className="
                  inline-flex
                  items-center
                  rounded-xl
                  border
                  border-[#232323]
                  bg-gradient-to-r
                  from-[#171717]
                  via-[#1A1A1A]
                  to-[#111111]
                  px-10
                  py-4
                  shadow-[0_0_20px_rgba(0,85,254,0.08)]
                "
              >
                <span className="text-white font-medium">
                  May 30 – 31, 2026 | 10 AM to 1 PM EDT
                </span>
              </div>
            </div>
          </div>

          {/* Right Section */}
          <div>
            <div
              className="
                w-full
                h-[320px]
                rounded-2xl
                bg-[#D9D9D9]
                border
                border-white/10
                shadow-[0_0_30px_rgba(0,0,0,0.4)]
              "
            />

            <div className="flex gap-4 mt-8">
              <button
                className="
                  flex-1
                  h-[58px]
                  rounded-xl
                  bg-gradient-to-r
                  from-[#0066FF]
                  via-[#4B6BFF]
                  to-[#8B5CF6]
                  text-white
                  font-medium
                  shadow-[0_0_30px_rgba(0,85,254,0.5)]
                  transition-all
                  duration-300
                  hover:scale-[1.02]
                "
              >
                Enroll Now
              </button>

              <button
                className="
                  flex-1
                  h-[58px]
                  rounded-xl
                  bg-[#EAEAEA]
                  text-black
                  font-medium
                  hover:bg-white
                  transition-all
                "
              >
                Download Brochure
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Information Card */}
        <div
          className="
            mt-24
            rounded-[24px]
            bg-[#101010]
            border
            border-[#1C1C1C]
            border-b-[2px]
            border-b-[#0055FE]
            p-10
            shadow-[0_0_40px_rgba(0,85,254,0.08)]
          "
        >
          <div className="grid md:grid-cols-4 gap-10">
            <div>
              <p className="text-[#7A7A7A] text-sm mb-3">Format</p>
              <h3 className="text-[20px] font-medium leading-[32px]">
                Live Instructor-led
                <br />
                + On-Demand
                <br />
                Sessions
              </h3>
            </div>

            <div>
              <p className="text-[#7A7A7A] text-sm mb-3">
                Admission Duration
              </p>
              <h3 className="text-[20px] font-medium">8 hours</h3>
            </div>

            <div>
              <p className="text-[#7A7A7A] text-sm mb-3">
                Program Validity
              </p>
              <h3 className="text-[20px] font-medium">$289</h3>
            </div>

            <div>
              <p className="text-[#7A7A7A] text-sm mb-3">Time</p>
              <h3 className="text-[20px] font-medium">
                10 AM to 1 PM EDT
              </h3>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
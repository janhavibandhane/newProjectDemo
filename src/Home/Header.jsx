export default function Header() {
  return (
    <header className="relative min-h-screen md:max-h-screen overflow-hidden bg-black text-white">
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
      {/* <div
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
      /> */}

      

      {/* Content */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-10 md:px-24 py-24">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left Section */}
          <div>
            <h1
              className="
                xl:text-[72px]
                text-[60px]
                leading-[82px]
                font-semibold
                tracking-[-3px]
                max-w-[650px]
                bg-gradient-to-r
                from-[#FFFFFF]
                via-[#cccccc]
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

          <div className="relative inline-flex items-center overflow-hidden rounded-xl border border-[#303030] bg-gradient-to-b from-[#2a2a2a] via-[#1a1a1a] to-[#111111] px-6 py-3 shadow-lg">
  <div className="absolute inset-x-0 top-0 h-[1px] bg-amber-600/20" />
  
  <span className="relative text-xs font-semibold tracking-wide text-white">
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
            >
              <img src="/Images/imageProject02.jpg" alt="Project Image" className="w-full h-full object-cover rounded-2xl" />
            </div>

            <div className="flex gap-4 mt-8">
              <button
                className="
                  flex-1
                  h-[58px]
                  rounded-xl
                  bg-gradient-to-b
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
              <p className="text-[#7A7A7A] text-sm mb-3">Admission Duration</p>
              <h3 className="text-[20px] font-medium">8 hours</h3>
            </div>

            <div>
              <p className="text-[#7A7A7A] text-sm mb-3">Program Validity</p>
              <h3 className="text-[20px] font-medium">$289</h3>
            </div>

            <div>
              <p className="text-[#7A7A7A] text-sm mb-3">Time</p>
              <h3 className="text-[20px] font-medium">10 AM to 1 PM EDT</h3>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

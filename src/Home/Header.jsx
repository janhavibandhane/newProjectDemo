export default function Header() {
  return (
    <header className="relative bg-[#050505] min-h-screen text-white overflow-hidden">
      {/* Top Right Glow */}
       {/* Left Glow */}
      <div className="absolute right-0 top-0 h-full w-[400px] bg-[#0055FE]/30 blur-[150px]" />

      <div
        className="absolute top-0 right-0 w-[700px] h-[700px]"
        // style={{
        //   background:
        //     "radial-gradient(circle, rgba(0,85,254,0.35) 0%, rgba(0,85,254,0) 70%)",
        // }}
      />

      <div className="relative max-w-[1440px] mx-auto px-16 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <h1 className="text-[70px] leading-[85px] font-bold tracking-[-2px] max-w-[650px]">
              AI for Modern
              <br />
              Project Managers
            </h1>

            <h2 className="text-[24px] text-[#D4A843] font-medium mt-8">
              Instructor-Led Live + Recorded Sessions
            </h2>

            <p className="text-[22px] leading-[34px] text-gray-300 mt-4 max-w-[600px]">
              Lead AI-powered projects with confidence, speed, and strategic
              clarity.
            </p>

            <div className="mt-12">
              <h3 className="text-[23px] text-gray-400 mb-4">
                Next Available Date:
              </h3>

              <div className="inline-flex items-center rounded-xl bg-[#D4A329]/10 border border-[#2A2A2A] px-8 py-3">
                <span className="text-white text-lg">
                  May 30 – 31, 2026 | 10 AM to 1 PM EDT
                </span>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div>
            <div className="w-full h-[350px] rounded-xl bg-gray-300" />

            <div className="flex gap-4 mt-6">
              <button className="flex-1 h-[58px] rounded-lg bg-gradient-to-b from-[#0055FE] to-[#8059E3] text-white font-medium transition duration-300 hover:opacity-90">
                Enroll Now
              </button>

              <button className="flex-1 h-[58px] rounded-lg bg-white text-black font-medium transition duration-300 hover:bg-gray-100">
                Download Brochure
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Stats Card */}
        <div className="mt-20 rounded-2xl bg-[#171717] border border-[#1E1E1E] border-b-[#0055FE] border-b-2 p-10">
          <div className="grid md:grid-cols-4 gap-10">
            <div>
              <p className="text-gray-400 text-sm mb-2">Format</p>
              <h3 className="text-[23px] font-medium leading-[30px]">
                Live Instructor-led + On-Demand Sessions
              </h3>
            </div>

            <div>
              <p className="text-gray-400 text-sm mb-2">
                Admission Duration
              </p>
              <h3 className="text-[23px] font-medium">8 hours</h3>
            </div>

            <div>
              <p className="text-gray-400 text-sm mb-2">
                Program Validity
              </p>
              <h3 className="text-[23px] font-medium">$289</h3>
            </div>

            <div>
              <p className="text-gray-400 text-sm mb-2">Time</p>
              <h3 className="text-[23px] font-medium">
                10 AM to 1 PM EDT
              </h3>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
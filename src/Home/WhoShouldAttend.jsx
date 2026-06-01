// import { Boxes } from "lucide-react";

export default function WhoShouldAttend() {
  const attendees = [
    "Project Managers, Program Managers, Delivery Managers",
    "PMO Leaders, Transformation Leaders",
    "Agile Coaches & Scrum Masters",
    "Product & Operations Professionals",
    "Consultants driving AI-led change",
  ];

  return (
    <section className="relative bg-[#050505] py-28 overflow-hidden">
      {/* Top Right Glow */}
      <div
        className="absolute top-0 right-0 w-[700px] h-[700px]"
        style={{
          background:
            "radial-gradient(circle, rgba(0,85,254,0.35) 0%, rgba(0,85,254,0) 70%)",
        }}
      />

      {/* Bottom Left Glow */}
      <div
        className="absolute bottom-0 left-0 w-[600px] h-[600px]"
        style={{
          background:
            "radial-gradient(circle, rgba(0,85,254,0.25) 0%, rgba(0,85,254,0) 70%)",
        }}
      />

      <div className="relative max-w-[1440px] mx-auto px-6">
        {/* Heading */}
        <div className="text-center">
          <h2 className="text-[56px] font-medium text-white">
            Who Should Attend?
          </h2>

          <p className="text-[#D4A843] text-[24px] mt-3">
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
                className="w-[240px] h-[140px] rounded-[20px] bg-[#101010] border border-white/5 flex flex-col items-center justify-center text-center px-5"
              >
                {/* <Boxes
                  size={26}
                  className="text-[#A855F7] mb-4"
                  strokeWidth={1.5}
                /> */}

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
                className="w-[240px] h-[140px] rounded-[20px] bg-[#101010] border border-white/5 flex flex-col items-center justify-center text-center px-5"
              >
                {/* <Boxes
                  size={26}
                  className="text-[#A855F7] mb-4"
                  strokeWidth={1.5}
                /> */}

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

          <button className="mt-8 h-[58px] px-14 rounded-lg text-white font-medium bg-gradient-to-b from-[#0055FE] to-[#8059E3] hover:opacity-90 transition">
            Enroll Now
          </button>
        </div>
      </div>
    </section>
  );
}
import {
  ArrowRight,
  Cpu,
  Cloud,
  ShieldCheck,
  Rocket,
} from "lucide-react";

const features = [
  {
    icon: Cpu,
    title: "AI-Powered\nSolutions",
    description:
      "Intelligent systems designed to learn, adapt, and evolve.",
  },
  {
    icon: Cloud,
    title: "Scalable Cloud\nInfrastructure",
    description:
      "Robust and secure cloud solutions built for scale.",
  },
  {
    icon: ShieldCheck,
    title: "Secure &\nReliable",
    description:
      "Enterprise-grade security ensuring complete reliability.",
  },
  {
    icon: Rocket,
    title: "Innovation\nDriven",
    description:
      "Pioneering innovation to solve real-world challenges.",
  },
];

const Home = () => {
  return (
    <section
      className="relative overflow-hidden bg-black bg-no-repeat pt-[90px]"
      style={{
        backgroundImage: `url("/background.png")`,
        backgroundSize: "100%",
        backgroundPosition: "center",
      }}
    >
      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/10"></div>

      {/* Main Container */}
      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-90px)] max-w-[1550px] items-center px-6 sm:px-10 lg:px-16">
        {/* Left Content */}
        <div className="max-w-[620px]">
          <p className="mb-5 text-[13px] font-medium uppercase tracking-[0.22em] text-[#f5a623]">
            Welcome To Agnivra Group
          </p>

          <h1 className="text-[42px] font-bold uppercase leading-[0.95] text-white sm:text-[72px] lg:text-[88px]">
            BUILDING
            <br />
            <span className="bg-gradient-to-r from-[#ff9f1a] to-[#ffd36b] bg-clip-text text-transparent">
              INTELLIGENT
            </span>
            <br />
            SYSTEMS
          </h1>

          <p className="mt-8 max-w-[560px] text-[16px] leading-[2] text-gray-300 sm:text-[17px]">
            Agnivra Group is a global technology and innovation company focused
            on building intelligent systems that empower businesses, enhance
            lives, and shape the future.
          </p>

          <div className="mt-10 flex flex-wrap gap-5">
            <button className="group flex items-center gap-3 rounded-md bg-gradient-to-r from-[#c87512] to-[#f5b233] px-8 py-4 text-[15px] font-medium text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(245,178,51,0.45)]">
              Explore Solutions

              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>

            <button className="group flex items-center gap-3 rounded-md border border-[#b97819] px-8 py-4 text-[15px] font-medium text-[#f5b233] transition-all duration-300 hover:bg-[#f5b233] hover:text-black">
              About Us

              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="absolute right-[-13.5%] top-65 hidden w-[58%] -translate-y-1/2 lg:block perspective-[1200px]">
          <img
            src="./main.png"
            alt="Agnivra Hero"
            className="h-auto w-[45%] object-contain drop-shadow-[0_0_40px_rgba(245,166,35,0.25)] animate-[axisSpin_12s_ease-in-out_infinite]"
          />
        </div>
      </div>

      {/* Feature Section */}
      <div className="relative z-20 mx-auto mt-15 w-full max-w-[1480px] px-4 pb-14 sm:px-8 lg:px-10">
        <div className="grid overflow-hidden rounded-2xl border border-[#1f1f1f] bg-[#070707]/95 backdrop-blur-xl md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className={`group relative border-[#1b1b1b] px-7 py-8 transition-all duration-300 hover:bg-[#0d0d0d] sm:px-8 ${
                  index !== features.length - 1 ? "xl:border-r" : ""
                }`}
              >
                {/* Glow */}
                <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f5a623]/10 blur-3xl"></div>
                </div>

                {/* Content */}
                <div className="relative z-10 flex gap-5">
                  {/* Icon */}
                  <div className="mt-1">
                    <Icon
                      size={30}
                      strokeWidth={1.7}
                      className="text-[#f5a623]"
                    />
                  </div>

                  {/* Text */}
                  <div>
                    <h3 className="whitespace-pre-line text-[20px] font-medium leading-[1.3] text-white">
                      {feature.title}
                    </h3>

                    <p className="mt-4 max-w-[220px] text-[13px] leading-[1.9] text-gray-400">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Glow */}
      <div className="absolute bottom-0 left-0 h-[1px] w-full bg-gradient-to-r from-transparent via-[#f5a623]/40 to-transparent"></div>
    </section>
  );
};

export default Home;
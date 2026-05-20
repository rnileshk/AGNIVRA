import {
  Users,
  Globe2,
  Rocket,
  Trophy,
  HeartPulse,
  Landmark,
  ShoppingBag,
  Factory,
  GraduationCap,
  Truck,
  Building2,
  Clapperboard,
  Plane,
} from "lucide-react";

const stats = [
  { icon: Users, value: "500+", label: "Experts Worldwide" },
  { icon: Globe2, value: "25+", label: "Countries Served" },
  { icon: Rocket, value: "120+", label: "Projects Delivered" },
  { icon: Trophy, value: "98%", label: "Client Satisfaction" },
];

const industries = [
  {
    icon: HeartPulse,
    title: "Healthcare",
  },
  {
    icon: Landmark,
    title: "Fintech",
  },
  {
    icon: ShoppingBag,
    title: "Retail & E-commerce",
  },
  {
    icon: Factory,
    title: "Manufacturing",
  },
  {
    icon: GraduationCap,
    title: "Education",
  },
  {
    icon: Truck,
    title: "Logistics & Supply Chain",
  },
  {
    icon: Building2,
    title: "Real Estate",
  },
  {
    icon: Clapperboard,
    title: "Media & Entertainment",
  },
  {
    icon: Plane,
    title: "Travel & Hospitality",
  },
];

const About = () => {
  return (
    <section className="relative overflow-hidden bg-black px-4 top-15 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1150px] overflow-hidden bg-[#050505]">
        {/* Top Hero */}
        <div
          className="relative min-h-[430px] bg-cover bg-no-repeat"
          style={{
            backgroundImage: `url("./about.png")`,
            backgroundSize: "80%",
            backgroundPosition: "right",
          }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/10"></div>

          {/* Text */}
          <div className="relative z-10 flex min-h-[430px] items-center px-5 sm:px-8 lg:px-10">
            <div className="max-w-[480px]">
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f5a623]">
                About Agnivra Group
              </p>

              <h2 className="text-[32px] font-semibold leading-[1.12] text-white sm:text-[40px] lg:text-[44px]">
                Driven by Vision.
                <br />
                Built on Innovation.
              </h2>

              <p className="mt-5 max-w-[430px] text-[14px] leading-[1.9] text-gray-300">
                Agnivra Group brings together exceptional talent, deep
                technology expertise, and a relentless drive to create impact.
                We partner with businesses to build the future today.
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="relative z-20 mx-auto mt-1 grid w-[92%] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-md border border-[#2a241a] bg-[#090909]/95 px-5 py-5 shadow-[0_0_25px_rgba(0,0,0,0.4)] backdrop-blur-md"
              >
                <div className="flex items-center gap-4">
                  <Icon
                    size={26}
                    strokeWidth={1.6}
                    className="shrink-0 text-[#f5a623]"
                  />

                  <div>
                    <h3 className="text-[28px] font-bold leading-none text-[#f5a623]">
                      {item.value}
                    </h3>

                    <p className="mt-2 text-[11px] text-gray-300">
                      {item.label}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mission Vision */}
        <div className="grid gap-10 px-5 pb-10 pt-10 sm:px-8 lg:grid-cols-2 lg:px-10">
          <div>
            <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f5a623]">
              Our Mission
            </h3>

            <p className="max-w-[430px] text-[12px] leading-[1.9] text-gray-400">
              To build intelligent, secure and scalable systems that create
              value and drive meaningful change.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f5a623]">
              Our Vision
            </h3>

            <p className="max-w-[430px] text-[12px] leading-[1.9] text-gray-400">
              To be a global leader in technology and innovation, empowering a
              smarter tomorrow.
            </p>
          </div>
        </div>

        {/* Industries Section */}
        <div className="border-t border-[#171717] px-5 py-10 sm:px-8 lg:px-10">
          {/* Heading */}
          <div className="max-w-[620px]">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f5a623]">
              Industries We Serve
            </p>

            <h2 className="text-[34px] font-semibold leading-[1.15] text-white sm:text-[42px]">
              Technology Solutions for
              <br />
              Every Industry
            </h2>

            <p className="mt-5 max-w-[520px] text-[14px] leading-[1.9] text-gray-400">
              We deliver tailored solutions across a wide range of industries to
              drive real business impact.
            </p>
          </div>

          {/* Grid */}
          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {industries.map((industry, index) => {
              const Icon = industry.icon;

              return (
                <div
                  key={index}
                  className="group flex items-center gap-4 rounded-md border border-[#1f1f1f] bg-[#090909] px-5 py-5 transition-all duration-300 hover:border-[#f5a623]/30 hover:bg-[#0d0d0d]"
                >
                  {/* Icon */}
                  <div className="flex h-10 w-10 items-center justify-center rounded-md border border-[#2a241a] bg-[#0f0f0f]">
                    <Icon
                      size={20}
                      strokeWidth={1.7}
                      className="text-[#f5a623]"
                    />
                  </div>

                  {/* Text */}
                  <h3 className="text-[15px] font-medium text-white">
                    {industry.title}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
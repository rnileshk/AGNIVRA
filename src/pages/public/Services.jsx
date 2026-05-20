import {
  BrainCircuit,
  Cloud,
  MonitorCog,
  Database,
  ShieldCheck,
  Cpu,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: BrainCircuit,
    title: "AI & Machine Learning",
    desc: "Build intelligent systems that learn and adapt.",
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    desc: "Scalable, secure and reliable cloud infrastructure.",
  },
  {
    icon: MonitorCog,
    title: "Software Development",
    desc: "Custom software solutions built for your business.",
  },
  {
    icon: Database,
    title: "Data Engineering",
    desc: "Unlock the power of data with our expertise.",
  },
  {
    icon: ShieldCheck,
    title: "Cyber Security",
    desc: "Protect your systems and data with advanced security.",
  },
  {
    icon: Cpu,
    title: "IT Consulting",
    desc: "Expert guidance for your technology journey.",
  },
];

const ServicesSection = () => {
  return (
    <section className="relative overflow-hidden bg-black top-10 px-4 py-10 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1150px] bg-[#050505] p-5 sm:p-7 lg:p-8">
        {/* Heading */}
        <div className="max-w-[620px]">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f5a623]">
            Our Services
          </p>

          <h2 className="text-[34px] font-semibold leading-[1.15] text-white sm:text-[42px]">
            End-to-End Solutions for
            <br />
            Modern Businesses
          </h2>

          <p className="mt-5 max-w-[540px] text-[14px] leading-[1.9] text-gray-400">
            We offer a wide range of services to help businesses transform,
            scale, and succeed in a digital world.
          </p>
        </div>

        {/* Services Grid */}
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={index}
                className="group rounded-md border border-[#1f1f1f] bg-[#090909] p-5 transition-all duration-300 hover:border-[#f5a623]/30 hover:bg-[#0c0c0c]"
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="flex h-11 w-11 items-center justify-center rounded-md border border-[#2a241a] bg-[#0f0f0f]">
                    <Icon
                      size={22}
                      strokeWidth={1.7}
                      className="text-[#f5a623]"
                    />
                  </div>

                  {/* Text */}
                  <div>
                    <h3 className="text-[16px] font-medium text-white">
                      {service.title}
                    </h3>

                    <p className="mt-3 max-w-[240px] text-[13px] leading-[1.8] text-gray-400">
                      {service.desc}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-md border border-[#1f1f1f] bg-[#090909] px-6 py-5 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-[20px] font-semibold text-[#f5a623]">
              Have a project in mind?
            </h3>

            <p className="mt-2 text-[14px] text-gray-400">
              Let&apos;s build something great together.
            </p>
          </div>

          <button className="group flex items-center gap-3 rounded-md bg-gradient-to-r from-[#c87512] to-[#f5b233] px-7 py-3 text-[14px] font-medium text-black transition-all duration-300 hover:scale-105">
            Get a Quote

            <ArrowRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-[#1a1a1a] bg-black text-white">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(245,166,35,0.08),transparent_45%)]"></div>

      <div className="relative z-10 mx-auto max-w-[1550px] px-6 py-4 sm:px-10 lg:px-16">
        {/* Top Grid */}
        <div className="grid gap-14 border-b border-[#1a1a1a] pb-14 md:grid-cols-2 lg:grid-cols-4">
          {/* Company */}
          <div>
            <img
              src="/logo.png"
              alt="Agnivra Logo"
              className="h-16 w-auto object-contain"
            />

            <p className="mt-6 max-w-[320px] text-[14px] leading-[2] text-gray-400">
              Agnivra Group builds intelligent digital systems focused on
              innovation, scalability, security, and next-generation technology
              solutions.
            </p>

            {/* Social */}
            <div className="mt-7 flex items-center gap-3">
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-[17px] font-semibold text-white">
              Quick Links
            </h3>

            <ul className="space-y-2">
              {[
                "Home",
                "About Us",
                "Services",
                "Industries",
                "Projects",
                "Contact",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="/"
                    className="group flex items-center gap-2 text-[14px] text-gray-400 transition hover:text-[#f5a623]"
                  >
                    <ArrowRight
                      size={14}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-6 text-[17px] font-semibold text-white">
              Services
            </h3>

            <ul className="space-y-2">
              {[
                "AI & Machine Learning",
                "Software Development",
                "Cloud Solutions",
                "Cyber Security",
                "IT Consulting",
                "Data Engineering",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="/"
                    className="group flex items-center gap-2 text-[14px] text-gray-400 transition hover:text-[#f5a623]"
                  >
                    <ArrowRight
                      size={14}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-[17px] font-semibold text-white">
              Contact Info
            </h3>

            <div className="space-y-2">
              <ContactItem
                icon={Phone}
                text="+91 9876543210"
              />

              <ContactItem
                icon={Mail}
                text="contact@agnivragroup.com"
              />

              <ContactItem
                icon={MapPin}
                text="Bangalore, India"
              />
            </div>

            {/* Newsletter */}
            <div className="mt-8">
              <h4 className="mb-4 text-[14px] font-medium text-white">
                Subscribe Newsletter
              </h4>

              <div className="flex overflow-hidden rounded-md border border-[#2a241a] bg-[#0d0d0d]">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-transparent px-4 py-3 text-[13px] text-white outline-none placeholder:text-gray-500"
                />

                <button className="bg-gradient-to-r from-[#c87512] to-[#f5b233] px-5 text-black transition hover:brightness-110">
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-5 pt-4 text-center md:flex-row">
          <p className="text-[13px] text-gray-500">
            © 2026 Agnivra Group. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <a
              href="/"
              className="text-[13px] text-gray-500 transition hover:text-[#f5a623]"
            >
              Privacy Policy
            </a>

            <a
              href="/"
              className="text-[13px] text-gray-500 transition hover:text-[#f5a623]"
            >
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

/* Social Icon */
const SocialIcon = ({ icon: Icon }) => {
  return (
    <button className="flex h-10 w-10 items-center justify-center rounded-md border border-[#2a241a] bg-[#0d0d0d] text-gray-400 transition hover:border-[#f5a623] hover:text-[#f5a623]">
      <Icon size={18} />
    </button>
  );
};

/* Contact Item */
const ContactItem = ({ icon: Icon, text }) => {
  return (
    <div className="flex items-start gap-4">
      <div className="mt-1 text-[#f5a623]">
        <Icon size={18} />
      </div>

      <p className="text-[14px] leading-[1.8] text-gray-400">{text}</p>
    </div>
  );
};

export default Footer;
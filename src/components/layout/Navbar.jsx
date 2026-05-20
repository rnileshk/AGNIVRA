import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, UserRound } from "lucide-react";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Careers", path: "/careers" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full bg-black">
      <div className="mx-auto flex h-[70px] max-w-[1500px] rounded-sm border border-[#171717] items-center justify-between px-6 sm:px-10 lg:px-20">
        {/* Logo */}
        <NavLink to="/" className="flex items-center">
          <img
            src="./logo.png"
            alt="Agnivra Group"
            className="h-[44px] w-auto object-contain sm:h-[50px]"
          />
        </NavLink>

        {/* Desktop Links */}
        <nav className="hidden items-right gap-[34px] lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `relative text-[15px] font-medium tracking-wide transition-all duration-300 ${
                  isActive
                    ? "text-[#f5a623] after:absolute after:-bottom-[6px] after:left-0 after:h-[2px] after:w-full after:bg-[#f5a623] after:shadow-[0_0_10px_#f5a623]"
                    : "text-white hover:text-[#f5a623]"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Button */}
        <NavLink
          to="/login"
          className="hidden items-center gap-2 rounded-[4px] border border-[#b87513] px-5 py-2 text-[12px] font-medium text-[#f5a623] transition-all duration-300 hover:bg-[#f5a623] hover:text-black lg:flex"
        >
          <UserRound size={13} />
          Client Portal
        </NavLink>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="text-[#f5a623] lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed right-0 top-[70px] h-[calc(100vh-70px)] w-[270px] border-l border-[#b87513]/30 bg-black px-7 py-8 transition-transform duration-300 lg:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <nav className="flex flex-col gap-7">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `relative text-sm font-medium transition ${
                  isActive
                    ? "text-[#f5a623] after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-8 after:bg-[#f5a623]"
                    : "text-white hover:text-[#f5a623]"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          <NavLink
            to="/client-portal"
            onClick={() => setOpen(false)}
            className="mt-3 flex items-center justify-center gap-2 rounded-[4px] border border-[#b87513] px-5 py-3 text-sm text-[#f5a623]"
          >
            <UserRound size={15} />
            Client Portal
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
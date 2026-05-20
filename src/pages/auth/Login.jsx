import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <section className="flex min-h-screen items-center justify-center bg-black px-4 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,166,35,0.08),transparent_35%)]"></div>

      <div className="relative w-full max-w-[430px]">
        {/* Logo */}
        <div className="absolute -top-20 left-1/2 -translate-x-1/2">
          <img
            src="/logo.png"
            alt="Agnivra Logo"
            className="h-20 w-auto object-contain"
          />
        </div>

        {/* Card */}
        <div className="rounded-md border border-[#1f1f1f] bg-[#0b0b0b]/95 px-7 py-8 shadow-[0_0_40px_rgba(0,0,0,0.45)] backdrop-blur-md">
          <h1 className="text-center text-[24px] font-semibold">
            Admin Login
          </h1>

          <p className="mt-4 text-center text-[13px] text-gray-400">
            Login to access the admin panel
          </p>

          <form className="mt-8 space-y-5">
            <div>
              <label className="mb-2 block text-[12px] text-gray-300">
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-sm border border-[#252525] bg-[#151515] px-4 py-3 text-[13px] text-white outline-none placeholder:text-gray-500 focus:border-[#f5a623]"
              />
            </div>

            <div>
              <label className="mb-2 block text-[12px] text-gray-300">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="w-full rounded-sm border border-[#252525] bg-[#151515] px-4 py-3 pr-11 text-[13px] text-white outline-none placeholder:text-gray-500 focus:border-[#f5a623]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#f5a623]"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>

              <button
                type="button"
                className="mt-3 block w-full text-right text-[12px] text-[#f5a623] hover:underline"
              >
                Forgot Password?
              </button>
            </div>

            <button
              type="submit"
              className="w-full rounded-sm bg-gradient-to-r from-[#c87512] to-[#f5b233] py-3 text-[14px] font-medium text-black transition hover:scale-[1.02]"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Login;
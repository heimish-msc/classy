import { useState } from 'react';
import svgPaths from "../../imports/Desktop1-1/svg-31o25juamw";

interface LoginProps {
  onLogin: (email: string, password: string) => void;
  onSwitchToSignup: () => void;
}

export function Login({ onLogin, onSwitchToSignup }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      onLogin(email, password);
    }
  };

  return (
    <div className="w-full max-w-[500px] rounded-[15px] bg-[rgba(255,255,255,0.86)] px-[60px] py-[40px] flex flex-col gap-5">

      <h1 className="font-['Poppins:Medium',sans-serif] text-[32px] leading-normal not-italic text-black">
        Log In
      </h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Email */}
        <div className="flex flex-col gap-[6px]">
          <label className="font-['Poppins:Medium',sans-serif] text-[14px] text-black">
            Email address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="h-[32px] w-full rounded-[10px] border border-[#d9d9d9] px-[10px] font-['Poppins:Medium',sans-serif] text-[10px] outline-none"
          />
        </div>

        {/* Password */}
        <div className="flex flex-col gap-[6px]">
          <label className="font-['Poppins:Medium',sans-serif] text-[14px] text-black">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="h-[32px] w-full rounded-[10px] border border-[#d9d9d9] px-[10px] font-['Poppins:Medium',sans-serif] text-[10px] outline-none"
          />
        </div>

        {/* Remember me + Forgot password */}
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-[9.956px] w-[9px] rounded-[2px] border border-black"
            />
            <span className="font-['Poppins:Medium',sans-serif] text-[9px] text-black">
              Remember for 30 days
            </span>
          </label>
          <button
            type="button"
            className="font-['Poppins:Medium',sans-serif] text-[10px] text-[#0c2a92] cursor-pointer hover:underline"
          >
            forgot password
          </button>
        </div>

        <button
          type="submit"
          className="h-[32px] w-full rounded-[10px] bg-[#3a5b22] transition-colors hover:bg-[#2d4619]"
        >
          <span className="font-['Poppins:Bold',sans-serif] text-[13px] text-white">Login</span>
        </button>
      </form>

      {/* Social login */}
      <div className="flex gap-[23px] justify-center flex-wrap">
        <button
          type="button"
          className="flex items-center gap-[10px] rounded-[10px] border border-[#d9d9d9] px-[20px] py-[4px] transition-colors hover:bg-gray-50"
        >
          <div className="size-[24px] flex-shrink-0">
            <svg className="size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <g>
                <path d={svgPaths.p257b0b00} fill="#FFC107" />
                <path d={svgPaths.p3347ed00} fill="#FF3D00" />
                <path d={svgPaths.p19b71500} fill="#4CAF50" />
                <path d={svgPaths.p3dad0040} fill="#1976D2" />
              </g>
            </svg>
          </div>
          <span className="font-['Poppins:Medium',sans-serif] text-[12px] text-black whitespace-nowrap">
            Sign in with Google
          </span>
        </button>

        <button
          type="button"
          className="flex w-[190px] items-center justify-center gap-[10px] rounded-[10px] border border-[#d9d9d9] px-[20px] py-[4px] transition-colors hover:bg-gray-50"
        >
          <div className="size-[24px] flex-shrink-0">
            <svg className="size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <g clipPath="url(#clip0_login_apple)">
                <g>
                  <path d={svgPaths.p91f2700} fill="black" />
                  <path d={svgPaths.p129e6660} fill="black" />
                  <path d={svgPaths.p3b588600} fill="black" />
                </g>
              </g>
              <defs>
                <clipPath id="clip0_login_apple">
                  <rect fill="white" height="24" width="24" />
                </clipPath>
              </defs>
            </svg>
          </div>
          <span className="font-['Poppins:Medium',sans-serif] text-[12px] text-black whitespace-nowrap">
            Sign in with Apple
          </span>
        </button>
      </div>

      {/* Switch to signup */}
      <p className="text-center font-['Poppins:Medium',sans-serif] text-[14px] text-black">
        Don't have an account?{' '}
        <button
          onClick={onSwitchToSignup}
          className="text-[#0f3dde] cursor-pointer hover:underline"
        >
          Sign Up
        </button>
      </p>
    </div>
  );
}

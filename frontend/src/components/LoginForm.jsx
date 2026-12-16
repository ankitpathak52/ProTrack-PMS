import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  AlertCircle,
  ShieldCheck,
} from "lucide-react";
import loginIllustration from "../assets/login-illustration.svg";
import logo from "../assets/logo.svg";
import { useLogin } from "../hooks/useLogin";

function LoginForm() {
  const navigate = useNavigate();
  const { login, isLoading } = useLogin();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [forgotHint, setForgotHint] = useState(false);

  const handleLogin = async (e) => {
    if (e) e.preventDefault();

    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    setError("");
    setForgotHint(false);

    try {
      await login({ email, password });
      navigate("/overview");
    } catch (err) {
      setError(err.message || "Invalid Email or Password");
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white">
      {/* Left Visual Showcase Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-[#0e0826] via-[#190f47] to-[#28166b] flex-col justify-between p-10 text-white">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-purple-600/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />

        {/* Top Brand Badge */}
        <div className="relative flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 backdrop-blur-xs flex items-center justify-center">
            <img src={logo} alt="ProTrack" className="w-5 h-5 brightness-0 invert" />
          </div>
          <div>
            <p className="text-sm font-bold tracking-wide">ProTrack</p>
            <p className="text-[11px] text-indigo-200/75">
              Enterprise Project Management
            </p>
          </div>
        </div>

        {/* Center Illustration */}
        <div className="relative flex flex-col items-center justify-center my-auto py-4">
          <img
            src={loginIllustration}
            alt="Project Management Workspace"
            className="w-[86%] max-w-[490px] drop-shadow-2xl"
          />

          <div className="text-center max-w-md mt-2">
            <h2 className="text-xl font-bold tracking-tight text-white">
              Plan smarter. Deliver faster.
            </h2>
            <p className="text-xs text-indigo-200/80 mt-1.5 leading-relaxed">
              Manage projects, milestones, sprints, and team velocity from one unified workspace.
            </p>
          </div>
        </div>

        {/* Bottom Feature Pills */}
        <div className="relative flex items-center justify-center gap-2.5 text-[11px] text-indigo-100/85">
          <span className="px-3 py-1 rounded-full bg-white/10 border border-white/10">
            Projects &amp; Milestones
          </span>
          <span className="px-3 py-1 rounded-full bg-white/10 border border-white/10">
            Sprint Tracking
          </span>
          <span className="px-3 py-1 rounded-full bg-white/10 border border-white/10">
            Team Collaboration
          </span>
        </div>
      </div>

      {/* Right Login Details Panel */}
      <div className="w-full lg:w-1/2 min-h-screen flex flex-col justify-between bg-white px-6 py-8 sm:px-12 lg:px-16">
        {/* Top Bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5 lg:hidden">
            <div className="w-9 h-9 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center">
              <img src={logo} alt="ProTrack" className="w-5 h-5" />
            </div>
            <span className="font-bold text-gray-900">ProTrack</span>
          </div>

          <div className="ml-auto inline-flex items-center gap-1.5 text-xs font-medium text-purple-700 bg-purple-50 border border-purple-100 px-3 py-1 rounded-full">
            <ShieldCheck size={14} />
            <span>Secure Portal</span>
          </div>
        </div>

        {/* Centered Form Content */}
        <div className="w-full max-w-[400px] mx-auto my-auto py-8">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-purple-600">
              Account Sign In
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 tracking-tight">
              Welcome back
            </h1>
            <p className="text-sm text-gray-500 mt-2">
              Enter your email and password to access your ProTrack workspace.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  className="w-full bg-gray-50/70 border border-gray-200 rounded-xl pl-10 pr-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:bg-white focus:border-purple-600 focus:ring-4 focus:ring-purple-500/10"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-semibold text-gray-700">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setForgotHint((v) => !v)}
                  className="text-xs font-semibold text-purple-600 hover:text-purple-700 hover:underline cursor-pointer transition"
                >
                  Forgot password?
                </button>
              </div>

              <div className="relative">
                <Lock
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  className="w-full bg-gray-50/70 border border-gray-200 rounded-xl pl-10 pr-11 py-3 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:bg-white focus:border-purple-600 focus:ring-4 focus:ring-purple-500/10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-gray-400 hover:text-purple-600 hover:bg-purple-50 cursor-pointer transition"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            {forgotHint && (
              <div className="rounded-xl bg-indigo-50 border border-indigo-100 px-3.5 py-2.5 text-xs text-indigo-700">
                Contact your workspace administrator to reset your password.
              </div>
            )}

            {/* Error */}
            {error && (
              <div className="flex items-center gap-2 rounded-xl bg-rose-50 border border-rose-200/80 px-3.5 py-2.5 text-xs font-medium text-rose-600">
                <AlertCircle size={15} className="shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 hover:from-violet-700 hover:via-purple-700 hover:to-indigo-700 text-white py-3.5 rounded-xl text-sm font-semibold shadow-md shadow-purple-500/25 hover:shadow-lg hover:shadow-purple-500/35 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            >
              <span>{isLoading ? "Signing in..." : "Sign in to Workspace"}</span>
              {!isLoading && <ArrowRight size={16} />}
            </button>
          </form>
        </div>

        {/* Bottom Footer */}
        <div className="text-center text-xs text-gray-400">
          Role-based access for Admins &amp; Team Members
        </div>
      </div>
    </div>
  );
}

export default LoginForm;

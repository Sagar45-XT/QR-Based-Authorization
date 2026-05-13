import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await api.post("/auth/login", { email, password });
      localStorage.setItem("token", response.data.accessToken);
      localStorage.setItem("role", response.data.user.role);
      const role = response.data.user.role;
      if (role === "ADMIN") {
        navigate("/admin-dashboard");
      } else if (role === "SUB_ADMIN") {
        navigate("/manager-dashboard");
      } else {
        navigate("/employee-dashboard");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Login Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.35),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(14,165,233,0.18),_transparent_28%)]" />
      <div className="absolute inset-0 opacity-80">
        <div className="absolute left-8 top-16 h-44 w-44 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="absolute right-10 top-28 h-64 w-64 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute left-8 bottom-24 h-28 w-28 rounded-full bg-fuchsia-500/20 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(15,23,42,0.9),_transparent_55%)]" />
      </div>

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-6 top-40 text-[10px] uppercase tracking-[0.35em] text-cyan-300/40">
          01001001 01101110 01110100 01100101 01101100
        </div>
        <div className="absolute right-6 top-24 text-[10px] uppercase tracking-[0.35em] text-violet-300/30">
          10111010 11001010 11100011 10011001 00110111
        </div>
        <div className="absolute left-10 bottom-28 text-[10px] uppercase tracking-[0.35em] text-slate-300/20">
          00101101 01101111 01110010 01100001 01100011
        </div>

        <div className="absolute left-1/2 top-20 h-32 w-[1px] -translate-x-1/2 bg-cyan-400/20" />
        <div className="absolute right-14 top-60 h-36 w-[1px] bg-violet-400/20 rotate-12" />
        <div className="absolute left-16 top-80 h-28 w-[1px] bg-violet-300/20 -rotate-6" />
        <div className="absolute left-14 top-40 h-20 w-[1px] bg-slate-200/10 rotate-45" />
        <div className="absolute right-24 top-16 h-16 w-[1px] bg-cyan-300/20 -rotate-12" />
        <div className="absolute left-4 bottom-12 h-16 w-[1px] bg-fuchsia-300/15 rotate-6" />

        <div className="absolute left-12 top-14 h-24 w-24 rounded-full border border-violet-500/20 bg-violet-500/5" />
        <div className="absolute right-10 top-32 h-16 w-16 rounded-full border border-cyan-400/20 bg-cyan-500/10" />
        <div className="absolute left-20 bottom-20 h-20 w-20 rounded-full border border-fuchsia-300/20 bg-fuchsia-500/8" />
        <div className="absolute right-20 bottom-24 h-12 w-12 rounded-full border border-slate-300/20 bg-slate-200/8" />
        <div className="absolute left-1/2 bottom-10 h-14 w-14 -translate-x-1/2 rounded-full border border-violet-300/15 bg-violet-300/10" />

        <div className="absolute left-24 top-28 h-2 w-20 rounded-full bg-cyan-400/20" />
        <div className="absolute right-10 top-10 h-2 w-24 rounded-full bg-violet-400/15" />
        <div className="absolute left-10 bottom-40 h-2 w-28 rounded-full bg-fuchsia-400/15" />
        <div className="absolute right-20 bottom-12 h-2 w-16 rounded-full bg-slate-300/15" />

        <div className="absolute inset-x-1/2 top-1/4 h-[220px] w-[220px] -translate-x-1/2 rounded-full border border-violet-500/20" />
        <div className="absolute left-10 top-1/2 h-28 w-28 rounded-full border border-cyan-400/20" />
        <div className="absolute right-14 bottom-16 h-20 w-20 rounded-full border border-fuchsia-300/20" />
      </div>

      <div className="relative mx-auto flex min-h-screen items-center justify-center px-5 py-12">
        <div className="absolute -top-12 left-1/2 -z-10 h-48 w-48 -translate-x-1/2 rounded-full bg-violet-500/10 blur-3xl" />
        <form
          onSubmit={handleLogin}
          className="relative w-full max-w-md overflow-hidden rounded-[36px] border border-white/10 bg-white/95 p-8 shadow-[0_40px_120px_rgba(79,70,229,0.18)] backdrop-blur-xl sm:p-10"
        >
          <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-violet-600 shadow-[0_0_40px_rgba(168,85,247,0.35)] ring-4 ring-white/70">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-12 w-12 text-white"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7 10V7a5 5 0 0 1 10 0v3"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <rect
                  x="5"
                  y="10"
                  width="14"
                  height="10"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="M9 15h6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>

          <div className="mt-16 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.4em] text-violet-600">
              Secure Access
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
              Login Now
            </h1>
            <p className="mt-3 text-sm text-slate-500">
              Enter your credentials to access smart office authorization.
            </p>
          </div>

          <div className="mt-10 space-y-5">
            <label className="relative block">
              <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-5 w-5"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3 7.5L12 13.5L21 7.5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M3 7.5V17.25C3 17.6642 3.33579 18 3.75 18H20.25C20.6642 18 21 17.6642 21 17.25V7.5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-3xl border border-slate-200 bg-slate-100 py-4 pl-12 pr-4 text-slate-900 outline-none transition hover:border-violet-300 focus:border-violet-500 focus:ring-2 focus:ring-violet-200"
              />
            </label>

            <label className="relative block">
              <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-5 w-5"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M16 11V8a4 4 0 1 0-8 0v3"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <rect
                    x="5"
                    y="11"
                    width="14"
                    height="8"
                    rx="2"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
              </span>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-3xl border border-slate-200 bg-slate-100 py-4 pl-12 pr-4 text-slate-900 outline-none transition hover:border-violet-300 focus:border-violet-500 focus:ring-2 focus:ring-violet-200"
              />
            </label>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center rounded-3xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-500 px-5 py-4 text-base font-semibold text-white shadow-[0_20px_50px_rgba(99,102,241,0.25)] transition duration-300 hover:scale-[1.01] hover:shadow-[0_25px_80px_rgba(168,85,247,0.24)] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? "Logging in..." : "Continue Securely"}
            </button>
          </div>

          <div className="mt-8 rounded-3xl border border-slate-200 bg-slate-50/80 p-4 text-sm text-slate-600 shadow-sm">
            <p className="font-semibold text-slate-900">Authorization tip</p>
            <p className="mt-1">Use your smart office credentials. We monitor access events for every session.</p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;


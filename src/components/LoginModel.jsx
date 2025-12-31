import React, { useState } from "react";

export const LoginModal = ({ isOpen, onClose, onLogin }) => {
  const [role, setRole] = useState("farmer"); // 'farmer' | 'stakeholder'

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      <div
        className="absolute inset-0 bg-emerald-950/40 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      <div className="relative bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        {/* Header */}
        <div className="p-8 text-center bg-emerald-600 text-white">
          <h2 className="text-2xl font-bold mb-2">Welcome Back</h2>
          <p className="text-emerald-100 opacity-90">
            Login to your KrushiMithra account
          </p>
        </div>

        {/* Body */}
        <div className="p-8">
          {/* Role Switch */}
          <div className="flex bg-slate-100 p-1 rounded-2xl mb-8">
            <button
              onClick={() => setRole("farmer")}
              className={`flex-1 py-2 px-4 rounded-xl text-sm font-semibold transition ${
                role === "farmer"
                  ? "bg-white text-emerald-700 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              Farmer
            </button>

            <button
              onClick={() => setRole("stakeholder")}
              className={`flex-1 py-2 px-4 rounded-xl text-sm font-semibold transition ${
                role === "stakeholder"
                  ? "bg-white text-emerald-700 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              Government
            </button>
          </div>

          {/* Form */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Mobile Number
              </label>
              <input
                type="tel"
                placeholder="+91 98XXX XXXXX"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition"
              />
            </div>

            {role === "stakeholder" && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Passcode
                </label>
                <input
                  type="password"
                  placeholder="••••••"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition"
                />
              </div>
            )}

            <button
              onClick={onLogin}
              className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl shadow-lg shadow-emerald-200 transition-all mt-6"
            >
              Get OTP
            </button>

            <button
              onClick={onClose}
              className="w-full py-2 text-slate-400 hover:text-slate-600 text-sm font-medium transition"
            >
              Cancel
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 bg-slate-50 border-t border-slate-100 text-center">
          <p className="text-slate-500 text-sm">
            Don't have an account?{" "}
            <span className="text-emerald-600 font-bold cursor-pointer">
              Register Now
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};
<LoginModal
  isOpen={isLoginOpen}
  onClose={() => setIsLoginOpen(false)}
  onLogin={handleLogin}
/>
// LoginModel.jsx

export default LoginModel;

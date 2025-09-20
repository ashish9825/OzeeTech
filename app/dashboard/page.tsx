"use client"

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { RotateCw } from "lucide-react";

function generateCaptcha() {
  const digits = "0123456789";
  let captcha = "";
  for (let i = 0; i < 4; i++) {
    captcha += digits.charAt(Math.floor(Math.random() * digits.length));
  }
  return captcha;
}

export default function DashboardLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [captcha, setCaptcha] = useState(generateCaptcha());
  const [captchaInput, setCaptchaInput] = useState("");
  const [error, setError] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (captchaInput !== captcha) {
      setError("Captcha does not match.");
      setCaptcha(generateCaptcha());
      setCaptchaInput("");
      return;
    }
    if (!username || !password) {
      setError("Username and password are required.");
      return;
    }
    setError("");
    setLoggedIn(true);
    setTimeout(() => {
      router.replace("/dashboard/main");
    }, 500);
  };

  const handleRefreshCaptcha = () => {
    setCaptcha(generateCaptcha());
    setCaptchaInput("");
    setError("");
  };

  if (loggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-blue-200 to-blue-400 dark:from-slate-900 dark:via-blue-900 dark:to-slate-900">
        <div className="w-full max-w-md bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-10 border border-blue-100 dark:border-blue-900 flex flex-col items-center justify-center">
          <h2 className="text-2xl font-bold text-blue-700 dark:text-blue-400 mb-4">Login Successful!</h2>
          <p className="text-blue-900 dark:text-blue-200 mb-2">Redirecting to dashboard...</p>
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-600 dark:border-blue-400"></div>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-blue-200 to-blue-400 dark:from-slate-900 dark:via-blue-900 dark:to-slate-900">
      <div className="w-full max-w-md bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-10 border border-blue-100 dark:border-blue-900">
        <h2 className="text-3xl font-extrabold mb-8 text-center text-blue-700 dark:text-blue-400 tracking-tight drop-shadow">Welcome to Dashboard</h2>
        <form onSubmit={handleSubmit} className="space-y-7">
          <div className="flex flex-col gap-2">
            <label htmlFor="username" className="block text-base font-semibold text-blue-900 dark:text-blue-200 mb-1">Username</label>
            <input
              id="username"
              name="username"
              type="text"
              autoComplete="username"
              value={username}
              onChange={e => setUsername(e.target.value)}
              className="w-full px-4 py-2 border border-blue-200 dark:border-blue-700 rounded-lg bg-white dark:bg-slate-700 text-blue-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-blue-400 dark:placeholder:text-blue-300 shadow-sm"
              placeholder="Enter your username"
              required
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="block text-base font-semibold text-blue-900 dark:text-blue-200 mb-1">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-blue-200 dark:border-blue-700 rounded-lg bg-white dark:bg-slate-700 text-blue-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-blue-400 dark:placeholder:text-blue-300 shadow-sm"
              placeholder="Enter your password"
              required
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="block text-base font-semibold text-blue-900 dark:text-blue-200 mb-1">Captcha</label>
            <div className="flex items-center justify-center gap-4">
              <input
                id="captchaInput"
                name="captchaInput"
                type="text"
                value={captchaInput}
                onChange={e => setCaptchaInput(e.target.value.replace(/[^0-9]/g, ""))}
                className="flex-1 min-w-0 px-4 py-2 border border-blue-200 dark:border-blue-700 rounded-lg bg-white dark:bg-slate-700 text-blue-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-blue-400 dark:placeholder:text-blue-300 shadow-sm text-center"
                placeholder="Enter captcha"
                required
              />
              <button type="button" onClick={handleRefreshCaptcha} className="flex items-center justify-center p-2 rounded-full bg-blue-100 dark:bg-blue-900 hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors duration-200 shadow border border-blue-300 dark:border-blue-800">
                <RotateCw className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </button>
              <span className="font-mono text-xl font-bold bg-gradient-to-r from-blue-200 via-blue-400 to-blue-600 dark:from-blue-900 dark:via-blue-700 dark:to-blue-400 px-5 py-2 rounded-lg text-blue-900 dark:text-blue-200 tracking-widest select-none shadow-lg border border-blue-300 dark:border-blue-800 whitespace-nowrap">
                {captcha}
              </span>
            </div>
          </div>
          {error && <div className="text-red-500 text-sm text-center mb-2 animate-pulse">{error}</div>}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-blue-400 hover:from-blue-700 hover:to-blue-500 text-white font-bold py-2 rounded-lg transition-all duration-200 shadow-lg hover:scale-105 cursor-pointer text-lg tracking-wide"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

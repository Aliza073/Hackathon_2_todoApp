"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth";
import { Mail, Lock, LogIn, UserPlus, ArrowRight } from "lucide-react";
import Link from "next/link";

interface AuthFormProps {
  type: "login" | "signup";
}

export default function AuthForm({ type }: AuthFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (type === "signup") {
        await authClient.signUp({ email, password });
      } else {
        await authClient.signIn({ email, password });
      }
      window.location.href = "/"; // Redirect on success
    } catch (err: any) {
      setError(err.message || "An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden transform transition-all duration-300 ease-in-out hover:shadow-3xl">
      <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 p-10 text-white text-center shadow-inner">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-5 mx-auto border-2 border-white/30">
          {type === "login" ? <LogIn size={40} strokeWidth={1.5} /> : <UserPlus size={40} strokeWidth={1.5} />}
        </div>
        <h2 className="text-4xl font-extrabold tracking-tight">
          {type === "login" ? "Welcome Back!" : "Join Us Today!"}
        </h2>
        <p className="mt-3 text-blue-100 font-medium text-lg">
          {type === "login"
            ? "Sign in to continue managing your tasks."
            : "Create your account and start organizing your life."}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="p-10 space-y-8">
        {error && (
          <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-800 rounded-lg shadow-sm text-md flex items-center gap-3 animate-shake">
            <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <p className="flex-1">{error}</p>
            <button onClick={() => setError("")} className="text-red-600 font-bold hover:underline">Dismiss</button>
          </div>
        )}

        <div className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2 tracking-wide">
              Email Address
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                <Mail size={20} />
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500 focus:border-transparent shadow-sm outline-none transition-all duration-300 placeholder-gray-400 text-lg"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2 tracking-wide">
              Password
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                <Lock size={20} />
              </span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500 focus:border-transparent shadow-sm outline-none transition-all duration-300 placeholder-gray-400 text-lg"
                required
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-br from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-blue-300 transition-all duration-300 ease-in-out flex items-center justify-center gap-3 group disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {loading ? (
            <div className="w-6 h-6 border-2 border-white/40 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <span className="text-lg">
                {type === "login" ? "Sign In" : "Sign Up"}
              </span>
              <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform duration-200" />
            </>
          )}
        </button>

        <div className="pt-6 text-center">
          <p className="text-gray-600 text-base">
            {type === "login" ? (
              <>
                Don't have an account?{" "}
                <Link href="/signup" className="text-indigo-600 font-bold hover:underline decoration-indigo-400 decoration-wavy">
                  Create one now
                </Link>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <Link href="/login" className="text-indigo-600 font-bold hover:underline decoration-indigo-400 decoration-wavy">
                  Sign in
                </Link>
              </>
            )}
          </p>
        </div>
      </form>
    </div>
  );
}

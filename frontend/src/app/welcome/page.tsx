"use client";

import Link from "next/link";
import { ArrowRight, LogIn, UserPlus } from "lucide-react";

export default function WelcomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 via-purple-200 to-pink-200 p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-10 text-center transform transition-all duration-300 ease-in-out hover:shadow-3xl">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-purple-700 mb-6">
          Welcome to TaskMaster Pro
        </h1>
        <p className="text-gray-700 text-lg mb-8 leading-relaxed">
          Ready to organize your tasks? Choose an option below to get started.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Link
            href="/login"
            className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-gradient-to-br from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white font-bold rounded-xl shadow-lg shadow-blue-300 transition-all duration-300 ease-in-out group"
          >
            <span className="text-lg mr-2">Sign In</span>
            <LogIn size={22} className="group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
          <Link
            href="/signup"
            className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-gradient-to-br from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white font-bold rounded-xl shadow-lg shadow-purple-300 transition-all duration-300 ease-in-out group"
          >
            <span className="text-lg mr-2">Sign Up</span>
            <UserPlus size={22} className="group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>
      </div>
    </div>
  );
}

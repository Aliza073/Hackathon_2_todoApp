"use client";

import AuthForm from "@/components/AuthForm";

export default function SignupPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 via-purple-200 to-pink-200 p-4">
      <AuthForm type="signup" />
    </div>
  );
}

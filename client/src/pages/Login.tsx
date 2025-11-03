import { useState } from "react";
import { useLocation } from "wouter";
import AuthLayout from "@/components/AuthLayout";
import LoginForm from "@/components/LoginForm";

export default function Login() {
  const [, setLocation] = useLocation();

  const handleLogin = (email: string, password: string, remember: boolean) => {
    console.log("Login attempt:", { email, remember });
    setLocation("/dashboard");
  };

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Sign in to continue to Karmic Canteen"
    >
      <LoginForm
        onLogin={handleLogin}
        onNavigateToRegister={() => setLocation("/register")}
      />
    </AuthLayout>
  );
}

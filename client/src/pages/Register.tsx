import { useLocation } from "wouter";
import AuthLayout from "@/components/AuthLayout";
import RegisterForm from "@/components/RegisterForm";
import { useToast } from "@/hooks/use-toast";

export default function Register() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleRegister = (data: {
    employeeId: string;
    name: string;
    phone: string;
    email: string;
    password: string;
  }) => {
    console.log("Register attempt:", data);
    toast({
      title: "Account created successfully!",
      description: "Please sign in to continue.",
    });
    setTimeout(() => setLocation("/"), 1500);
  };

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Register to access Karmic Canteen"
    >
      <RegisterForm
        onRegister={handleRegister}
        onNavigateToLogin={() => setLocation("/")}
      />
    </AuthLayout>
  );
}

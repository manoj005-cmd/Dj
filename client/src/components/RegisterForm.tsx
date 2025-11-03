import { useState } from "react";
import { Eye, EyeOff, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface RegisterFormProps {
  onRegister?: (data: {
    employeeId: string;
    name: string;
    phone: string;
    email: string;
    password: string;
  }) => void;
  onNavigateToLogin?: () => void;
}

export default function RegisterForm({ onRegister, onNavigateToLogin }: RegisterFormProps) {
  const [formData, setFormData] = useState({
    employeeId: "",
    name: "",
    phone: "",
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  const isKarmicEmail = formData.email.endsWith("@karmicsolutions.com");
  const showEmailValidation = formData.email.length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isKarmicEmail) {
      onRegister?.(formData);
    }
  };

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="employeeId">Employee ID</Label>
        <Input
          id="employeeId"
          type="text"
          placeholder="e.g., EMP12345"
          value={formData.employeeId}
          onChange={(e) => updateField("employeeId", e.target.value)}
          required
          data-testid="input-employee-id"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="name">Full Name</Label>
        <Input
          id="name"
          type="text"
          placeholder="Enter your full name"
          value={formData.name}
          onChange={(e) => updateField("name", e.target.value)}
          required
          data-testid="input-name"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">Phone Number</Label>
        <Input
          id="phone"
          type="tel"
          placeholder="+91 98765 43210"
          value={formData.phone}
          onChange={(e) => updateField("phone", e.target.value)}
          required
          data-testid="input-phone"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Karmic Solutions Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="your.name@karmicsolutions.com"
          value={formData.email}
          onChange={(e) => updateField("email", e.target.value)}
          required
          data-testid="input-email"
        />
        {showEmailValidation && (
          <div className="flex items-center gap-2 text-sm">
            {isKarmicEmail ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                <span className="text-green-600">Valid Karmic Solutions email</span>
              </>
            ) : (
              <>
                <XCircle className="h-4 w-4 text-destructive" />
                <span className="text-destructive">Must use @karmicsolutions.com domain</span>
              </>
            )}
          </div>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <div className="relative">
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Create a strong password"
            value={formData.password}
            onChange={(e) => updateField("password", e.target.value)}
            required
            data-testid="input-password"
          />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="absolute right-0 top-0 h-full px-3"
            onClick={() => setShowPassword(!showPassword)}
            data-testid="button-toggle-password"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>

      <Button
        type="submit"
        className="w-full"
        disabled={!isKarmicEmail}
        data-testid="button-register"
      >
        Create Account
      </Button>

      <div className="text-center text-sm">
        <span className="text-muted-foreground">Already have an account? </span>
        <button
          type="button"
          className="text-primary hover:underline"
          onClick={onNavigateToLogin}
          data-testid="link-login"
        >
          Sign in here
        </button>
      </div>
    </form>
  );
}

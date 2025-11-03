import AuthLayout from '../AuthLayout';
import { Button } from '@/components/ui/button';

export default function AuthLayoutExample() {
  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Sign in to continue to Karmic Canteen"
    >
      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">This is a placeholder for auth content</p>
        <Button className="w-full">Sample Button</Button>
      </div>
    </AuthLayout>
  );
}

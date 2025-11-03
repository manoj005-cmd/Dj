import LoginForm from '../LoginForm';
import AuthLayout from '../AuthLayout';

export default function LoginFormExample() {
  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Sign in to continue to Karmic Canteen"
    >
      <LoginForm
        onLogin={(email, password, remember) => {
          console.log('Login:', { email, password, remember });
        }}
        onNavigateToRegister={() => console.log('Navigate to register')}
      />
    </AuthLayout>
  );
}

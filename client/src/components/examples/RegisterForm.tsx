import RegisterForm from '../RegisterForm';
import AuthLayout from '../AuthLayout';

export default function RegisterFormExample() {
  return (
    <AuthLayout
      title="Create Account"
      subtitle="Register to access Karmic Canteen"
    >
      <RegisterForm
        onRegister={(data) => {
          console.log('Register:', data);
        }}
        onNavigateToLogin={() => console.log('Navigate to login')}
      />
    </AuthLayout>
  );
}

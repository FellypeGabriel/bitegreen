import AuthForm from './auth-form';

export default function AuthPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center bg-background-light dark:bg-background-dark group/design-root" style={{ fontFamily: 'Inter, "Noto Sans", sans-serif' }}>
      <div className="flex w-full max-w-md flex-col items-center p-6 pt-16 sm:p-8">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 bg-center bg-no-repeat bg-cover rounded-xl" style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuDCM5ldw-c5l6Cl8RU0HuqSsHFdBqGAIDaNOk1SWqfaDqn_5hHrmvNa93k2E59i1OL5-dpKBUGv4Qj8kd-4e3FctMbyYm38AXHMPJL0PIaoW_MmybX_YEaJSKhfTaG2ZSOIw2c8TcSleekX3F5rZrCTTqcp_OCj9LWrbMhVJqqGXzg6I4HeaH3EYekFvpOy6noQGRuUOC2w89dc-qy5rLX5edub5nIRkROsQLXmQ1nX9vAuQxJuG4t-a2LbaRLDF6my7bD-85dUZBMs")` }}></div>
          <span className="text-3xl font-bold text-primary">Bitegreen</span>
        </div>
        <AuthForm />
      </div>
    </div>
  );
}
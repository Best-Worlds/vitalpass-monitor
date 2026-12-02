import { BrandMark } from "@/components/brand-mark";
import { LoginForm } from "@/components/login-form";

export default function LoginPage() {
  return (
    <div className="flex flex-1 items-center justify-center px-4 py-16">
      <div className="w-full max-w-sm rounded-xl border border-border bg-card p-8 shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
        <BrandMark tone="dark" />
        <h1 className="mt-6 text-[1.75rem] leading-tight font-bold tracking-tight">
          Sign in
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Access your VitalPass monitoring dashboard.
        </p>
        <div className="mt-6">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}

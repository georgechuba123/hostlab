import Link from "next/link";
import SignUpForm from "./signupform";
import SocialAuth from "@/components/SocialAuth";

export default function SignUpPage() {
  return (
    <>
      <div>
        <h2 className="mt-8 text-2xl font-bold leading-9 tracking-tight text-[var(--foreground)]">
          Create your account
        </h2>
        <p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">
          Already have an account?{" "}
          <Link
            href="/auth/signin"
            className="font-semibold text-[var(--primary)] hover:text-[var(--primary)]/80"
          >
            Sign in instead
          </Link>
        </p>
      </div>

      <div className="mt-10">
        <SignUpForm />
        <div className="mt-10">
          <div className="relative">
            <div
              className="absolute inset-0 flex items-center"
              aria-hidden="true"
            >
              <div className="w-full border-t border-[var(--border)]" />
            </div>
            <div className="relative flex justify-center text-sm font-medium leading-6">
              <span className="bg-[var(--background)] px-6 text-[var(--muted-foreground)]">
                Or register with
              </span>
            </div>
          </div>

          <SocialAuth />
        </div>
      </div>
    </>
  );
}

"use client";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import Link from "next/link";
import { useState } from "react";
import { schema } from "./schema";
import { JoiConfig } from "@/app/lib/utils";
import { toast } from "sonner";
import { SignUp } from "./actions";
export default function SignUpForm() {
  const [formData, setFormData] = useState<any>({});
  const [isLoading, setIsLoading] = useState(false);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value.toLowerCase() });
  };

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();

    const { error, value } = schema.validate(formData, JoiConfig);

    if (error)
      return error.details.forEach((err) => {
        toast.error(err.message);
      });

    setIsLoading(true);
    try {
      const res = await SignUp(value);

      if (res.error) return toast.error(res.error);
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid grid-cols-2 gap-4">
        <Input
          onChange={handleChange}
          value={formData.firstName ?? ""}
          label="First name"
          id="firstName"
          name="firstName"
          type="text"
          autoComplete="given-name"
        />
        <Input
          onChange={handleChange}
          value={formData.lastName ?? ""}
          label="Last name"
          id="lastName"
          name="lastName"
          type="text"
          autoComplete="family-name"
        />
      </div>

      <Input
        onChange={handleChange}
        value={formData.email ?? ""}
        label="Email address"
        id="email"
        name="email"
        type="text"
        autoComplete="email"
      />

      <Input
        onChange={handleChange}
        value={formData.password ?? ""}
        label="Password"
        id="password"
        name="password"
        type="password"
        autoComplete="new-password"
      />

      <div className="flex items-center gap-3">
        <input
          onChange={(e) =>
            setFormData({ ...formData, terms: e.target.checked })
          }
          id="terms"
          name="terms"
          type="checkbox"
          className="h-4 w-4 rounded border-[var(--border)] bg-[var(--background)] text-[var(--primary)] focus:ring-[var(--primary)] focus:ring-offset-[var(--background)]"
        />
        <label
          htmlFor="terms"
          className="text-sm text-[var(--muted-foreground)]"
        >
          I agree to the{" "}
          <Link
            href="#"
            className="font-medium text-[var(--foreground)] hover:text-[var(--primary)]"
          >
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link
            href="#"
            className="font-medium text-[var(--foreground)] hover:text-[var(--primary)]"
          >
            Privacy Policy
          </Link>
        </label>
      </div>

      <Button type="submit" fullWidth size="lg" isLoading={isLoading}>
        Create account
      </Button>
    </form>
  );
}

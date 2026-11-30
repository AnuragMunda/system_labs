"use client";

import { type SyntheticEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/store/hooks";
import { registerThunk } from "@/store/authSlice";
import { AuthInput } from "./ui/auth-input";
import { PasswordInput } from "./ui/password-input";
import { AuthSubmitButton } from "./ui/auth-submit-button";
import { FormError } from "./ui/form-error";
import { PasswordStrength, getPasswordRequirements } from "./ui/password-strength";
import { EMAIL_PATTERN } from "@/lib/constants";
import { validateForm, type FormErrors } from "@/lib/utils";

// Signup form: validates name/email/password/confirm and enforces password
// requirements via PasswordStrength, then registers with the backend.
export function SignupForm() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [formError, setFormError] = useState<string | undefined>();
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(undefined);

    const nextErrors = validateForm(
      { name, email, password, confirmPassword },
      {
        name: { required: "Enter your full name." },
        email: {
          required: "Enter your email address.",
          pattern: {
            value: EMAIL_PATTERN,
            message: "Enter a valid email address.",
          },
        },
        password: {
          required: "Create a password.",
          custom: (value) =>
            getPasswordRequirements(String(value)).some((r) => !r.met)
              ? "Password does not meet all requirements."
              : undefined,
        },
        confirmPassword: {
          required: "Confirm your password.",
          match: { field: "password", message: "Passwords do not match." },
        },
      },
    );

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setFormError(undefined);

    try {
      // register issues no tokens, so we send only the collected fields and
      // send the user to login to authenticate afterwards.
      await dispatch(registerThunk({ name, email, password })).unwrap();
      router.push("/login");
    } catch (err) {
      const message =
        err && typeof err === "object" && "message" in err
          ? String((err as { message: unknown }).message)
          : "Something went wrong. Please try again.";
      setFormError(message);
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <FormError message={formError} />

      <AuthInput
        label="Full Name"
        type="text"
        name="name"
        autoComplete="name"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        error={errors.name}
        disabled={submitting}
      />

      <AuthInput
        label="Email"
        type="email"
        name="email"
        autoComplete="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={errors.email}
        disabled={submitting}
      />

      <div>
        <PasswordInput
          label="Password"
          name="password"
          autoComplete="new-password"
          placeholder="Create a password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          disabled={submitting}
        />
        <PasswordStrength password={password} />
      </div>

      <PasswordInput
        label="Confirm Password"
        name="confirmPassword"
        autoComplete="new-password"
        placeholder="Confirm your password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        error={errors.confirmPassword}
        disabled={submitting}
      />

      <AuthSubmitButton
        label="Create Account"
        loadingLabel="Creating account..."
        loading={submitting}
      />

      <p className="mt-2 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-foreground hover:text-primary"
        >
          Sign In
        </Link>
      </p>
    </form>
  );
}

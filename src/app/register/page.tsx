import type { Metadata } from "next";
import Link from "next/link";
import { register } from "@/app/actions/auth";
import { AuthCard } from "@/components/auth/AuthCard";
import { ActionForm } from "@/components/auth/Form";

export const metadata: Metadata = { title: "Create account | DuoNext", robots: { index: false } };

export default function RegisterPage() {
  return (
    <AuthCard title="Create account">
      <ActionForm
        action={register}
        submit="Create account"
        fields={[
          { label: "Name", name: "name", autoComplete: "name", required: true },
          { label: "Email", name: "email", type: "email", autoComplete: "email", required: true },
          { label: "Password (8 characters or more)", name: "password", type: "password", autoComplete: "new-password", required: true, minLength: 8 },
        ]}
      />
      <p className="text-sm">
        Already registered? <Link href="/login" className="underline">Log in</Link>
      </p>
    </AuthCard>
  );
}

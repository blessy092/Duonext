import type { Metadata } from "next";
import Link from "next/link";
import { login } from "@/app/actions/auth";
import { AuthCard } from "@/components/auth/AuthCard";
import { ActionForm } from "@/components/auth/Form";

export const metadata: Metadata = { title: "Log in | DuoNext", robots: { index: false } };

export default function LoginPage() {
  return (
    <AuthCard title="Log in">
      <ActionForm
        action={login}
        submit="Log in"
        fields={[
          { label: "Email", name: "email", type: "email", autoComplete: "email", required: true },
          { label: "Password", name: "password", type: "password", autoComplete: "current-password", required: true },
        ]}
      />
      <p className="text-sm">
        New here? <Link href="/register" className="underline">Create an account</Link>
      </p>
    </AuthCard>
  );
}

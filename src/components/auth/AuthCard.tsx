import type { ReactNode } from "react";
import { HeartDivider } from "@/components/ui/decor";

export function AuthCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-md px-6 py-12 text-center">
      <h1 className="text-4xl font-semibold">{title}</h1>
      <HeartDivider className="mt-3" />
      <div className="mt-8 space-y-6 rounded-2xl border border-blush bg-white p-7">{children}</div>
    </div>
  );
}

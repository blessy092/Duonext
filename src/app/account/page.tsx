import type { Metadata } from "next";
import { Suspense } from "react";
import { changePassword, logout, updateProfile } from "@/app/actions/auth";
import { ActionForm } from "@/components/auth/Form";
import { SavedItems } from "@/components/auth/SavedItems";
import { ButtonLink, buttonClass } from "@/components/ui/Button";
import { Orders } from "@/components/checkout/Orders";
import { requireUser } from "@/lib/auth";
import { roleOf } from "@/lib/roles";

export const metadata: Metadata = { title: "My account | DuoNext", robots: { index: false } };

const card = "rounded-2xl border border-blush bg-white p-7";

export default function AccountPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="text-4xl font-semibold">My account</h1>
      <Suspense fallback={<p className="mt-6">Loading your account…</p>}>
        <Account />
      </Suspense>
    </div>
  );
}

async function Account() {
  const user = await requireUser();
  const { name = "", phone = "" } = user.user_metadata as { name?: string; phone?: string };
  return (
    <>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="break-all">Signed in as {user.email}</p>
        <div className="flex flex-wrap gap-3">
          {roleOf(user) === "admin" && <ButtonLink href="/admin">Admin dashboard</ButtonLink>}
          <form action={logout}>
            <button type="submit" className={buttonClass("outline")}>Log out</button>
          </form>
        </div>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <section className={card}>
          <h2 className="mb-4 text-2xl font-semibold">My details</h2>
          <ActionForm
            action={updateProfile}
            submit="Save details"
            fields={[
              { label: "Name", name: "name", defaultValue: name, autoComplete: "name", required: true },
              { label: "Phone", name: "phone", type: "tel", defaultValue: phone, autoComplete: "tel" },
            ]}
          />
        </section>
        <section className={card}>
          <h2 className="mb-4 text-2xl font-semibold">Change password</h2>
          <ActionForm
            action={changePassword}
            submit="Change password"
            fields={[
              { label: "New password", name: "password", type: "password", autoComplete: "new-password", required: true, minLength: 8 },
              { label: "Repeat new password", name: "confirm", type: "password", autoComplete: "new-password", required: true },
            ]}
          />
        </section>
        <section className={`${card} md:col-span-2`}>
          <h2 className="mb-4 text-2xl font-semibold">Saved on this device</h2>
          <SavedItems />
        </section>
        <section className={`${card} md:col-span-2`}>
          <h2 className="mb-4 text-2xl font-semibold">My orders</h2>
          <Orders userId={user.id} />
        </section>
      </div>
    </>
  );
}

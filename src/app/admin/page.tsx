import type { Metadata } from "next";
import { Suspense } from "react";
import { changeUser, createUser } from "@/app/actions/admin";
import { logout } from "@/app/actions/auth";
import { ProductList } from "@/components/admin/ProductList";
import { ActionForm, inputClass } from "@/components/auth/Form";
import { Orders } from "@/components/checkout/Orders";
import { buttonClass } from "@/components/ui/Button";
import { requireAdmin } from "@/lib/auth";
import { isBlocked, roleOf } from "@/lib/roles";
import { adminClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Admin | DuoNext", robots: { index: false } };

const card = "rounded-2xl border border-blush bg-white p-7";
const PER_PAGE = 50;

export default function AdminPage({ searchParams }: PageProps<"/admin">) {
  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-4xl font-semibold">Admin dashboard</h1>
      <Suspense fallback={<p className="mt-6">Loading…</p>}>
        <Dashboard searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Dashboard({ searchParams }: Pick<PageProps<"/admin">, "searchParams">) {
  const admin = await requireAdmin();
  const page = Math.max(1, Math.floor(Number((await searchParams).page)) || 1);
  const { data, error } = await adminClient().auth.admin.listUsers({ page, perPage: PER_PAGE });
  if (error) throw new Error("Could not load users.");
  const { users } = data;
  const total = "total" in data ? data.total : users.length;

  return (
    <>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="break-all">Signed in as {admin.email} · {total} account{total === 1 ? "" : "s"}</p>
        <form action={logout}>
          <button type="submit" className={buttonClass("outline")}>Log out</button>
        </form>
      </div>

      <section className={`${card} mt-8`}>
        <ProductList />
      </section>

      <section className={`${card} mt-6`}>
        <h2 className="mb-4 text-2xl font-semibold">Paid orders</h2>
        <Orders />
      </section>

      <section className={`${card} mt-6`}>
        <h2 className="text-2xl font-semibold">Users</h2>
        <ul className="mt-4 divide-y divide-blush">
          {users.map((u) => {
            const role = roleOf(u);
            const blocked = isBlocked(u);
            const self = u.id === admin.id;
            return (
              <li key={u.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                <div className="min-w-0">
                  <p className="font-medium">{String(u.user_metadata.name ?? "No name")}{self && " (you)"}</p>
                  <p className="break-all text-sm">{u.email}</p>
                  <p className="text-xs uppercase tracking-[0.15em] text-mocha-deep">
                    {role}
                    {blocked && " · blocked"}
                    {!u.email_confirmed_at && " · email not confirmed"}
                  </p>
                </div>
                {!self && (
                  <form action={changeUser} className="flex flex-wrap gap-2">
                    <input type="hidden" name="id" value={u.id} />
                    <button name="change" value={role === "admin" ? "make-user" : "make-admin"} className={buttonClass("outline")}>
                      {role === "admin" ? "Make user" : "Make admin"}
                    </button>
                    <button name="change" value={blocked ? "unblock" : "block"} className={buttonClass("outline")}>
                      {blocked ? "Unblock" : "Block"}
                    </button>
                  </form>
                )}
              </li>
            );
          })}
        </ul>
        {(page > 1 || page * PER_PAGE < total) && (
          <nav aria-label="Users pages" className="mt-4 flex justify-between text-sm underline">
            {page > 1 ? <a href={`/admin?page=${page - 1}`}>Previous</a> : <span />}
            {page * PER_PAGE < total && <a href={`/admin?page=${page + 1}`}>Next</a>}
          </nav>
        )}
      </section>

      <section className={`${card} mt-6 max-w-md`}>
        <h2 className="mb-4 text-2xl font-semibold">Add a user</h2>
        <ActionForm
          action={createUser}
          submit="Add user"
          fields={[
            { label: "Name", name: "name", autoComplete: "off", required: true },
            { label: "Email", name: "email", type: "email", autoComplete: "off", required: true },
            { label: "Temporary password", name: "password", type: "password", autoComplete: "new-password", required: true, minLength: 8 },
          ]}
        >
          <label className="block text-sm">
            Role
            <select name="role" defaultValue="user" className={inputClass}>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </label>
        </ActionForm>
      </section>
    </>
  );
}

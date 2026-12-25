import { paidOrders } from "@/lib/razorpay";
import { formatINR } from "@/lib/utils/money";

const date = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });

/** Paid orders. Without a user id this is the admin view, with delivery details. */
export async function Orders({ userId }: { userId?: string }) {
  const orders = await paidOrders(userId).catch(() => null);
  if (!orders) return <p className="text-sm">Orders could not be loaded just now.</p>;
  if (orders.length === 0) return <p className="text-sm">No paid orders yet.</p>;
  return (
    <ul className="divide-y divide-blush">
      {orders.map((o) => (
        <li key={o.id} className="py-4 text-sm">
          <p className="flex flex-wrap justify-between gap-2 font-medium">
            <span>{date.format(o.created_at * 1000)}</span>
            <span>{formatINR(o.amount)}</span>
          </p>
          <p>{Object.keys(o.notes).filter((k) => k.startsWith("items_")).sort().map((k) => o.notes[k]).join("")}</p>
          {!userId && (
            <p className="break-words">{o.notes.name} · {o.notes.phone} · {o.notes.email}<br />{o.notes.address}</p>
          )}
          <p className="break-all text-xs text-mocha-deep">{o.id}</p>
        </li>
      ))}
    </ul>
  );
}

"use client";

export function DeleteButton({ name }: { name: string }) {
  return (
    <button
      type="submit"
      className="text-red-700 underline"
      onClick={(e) => {
        if (!confirm(`Delete "${name}"? This cannot be undone.`)) e.preventDefault();
      }}
    >
      Delete
    </button>
  );
}

import { Logo } from "@/components/ui/Logo";

export default function Loading() {
  return (
    <div role="status" className="grid min-h-[60vh] place-items-center">
      <div className="animate-pulse">
        <Logo size={160} priority />
      </div>
      <span className="sr-only">Loading</span>
    </div>
  );
}

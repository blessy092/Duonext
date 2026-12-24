import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="px-6 py-24 text-center">
      <h1 className="text-4xl font-semibold">We couldn’t find that page</h1>
      <p className="mt-3">It may have moved, or the link may be mistyped.</p>
      <ButtonLink href="/" className="mt-6">Back to home</ButtonLink>
    </div>
  );
}

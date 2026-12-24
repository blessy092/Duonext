/* Page transition: a CSS fade, so content never depends on JavaScript to appear. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="animate-fade">{children}</div>;
}

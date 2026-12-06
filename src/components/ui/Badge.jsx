export default function Badge({ children }) {
  return (
    <span className="rounded-md bg-sky px-2.5 py-1 text-sm font-medium text-brand-dark transition-colors hover:bg-brand hover:text-white">
      {children}
    </span>
  );
}

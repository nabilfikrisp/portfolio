export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="max-width-app blog-article w-full min-w-0 flex-1">
      <div className="min-w-0">{children}</div>
    </div>
  );
}

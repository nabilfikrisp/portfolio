import { cn } from "@/lib/utils";

export default function RootSiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "bg-my-background flex min-h-screen flex-col subpixel-antialiased",
      )}
    >
      {children}
    </div>
  );
}

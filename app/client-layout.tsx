"use client";

export default function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="min-h-dvh" aria-label="Main content">
      {children}
    </main>
  );
}

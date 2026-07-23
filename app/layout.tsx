import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zafiro — Acabados arquitectónicos de lujo",
  description: "Cerámica, porcelanato y acabados arquitectónicos de lujo en Honduras. Transforma cada espacio en una obra maestra.",
  keywords: ["cerámica", "porcelanato", "acabados", "arquitectura", "diseño", "Honduras", "materiales de construcción"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}

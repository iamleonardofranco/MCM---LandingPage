import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MCM Business Tech | Canales en acción",
  description: "Marketing digital, generación de tráfico y comunidades.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try { document.documentElement.dataset.theme = localStorage.getItem('mcm-theme') === 'dark' ? 'dark' : 'light'; } catch { document.documentElement.dataset.theme = 'light'; }" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

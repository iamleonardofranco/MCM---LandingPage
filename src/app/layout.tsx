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
        <meta name="facebook-domain-verification" content="4sl6k8ogyuj8l9of2oavr0z8h7fm62" />
        <script dangerouslySetInnerHTML={{ __html: "try { document.documentElement.dataset.theme = localStorage.getItem('mcm-theme') === 'dark' ? 'dark' : 'light'; } catch { document.documentElement.dataset.theme = 'light'; }" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

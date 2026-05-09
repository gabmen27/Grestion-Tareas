import type { Metadata } from "next";
import "./globals.css";
// IMPORTANTE: Que el nombre del archivo sea el correcto
import TareaProvider from "./providers/TareaProviders"; 

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="bg-slate-900 text-white">
        <TareaProvider>
          {children}
        </TareaProvider>
      </body>
    </html>
  );
}
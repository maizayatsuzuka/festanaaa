import "./globals.css";
import type { Metadata } from "next";
import { LanguageProvider } from "@/components/LanguageProvider";

export const metadata: Metadata = {
  title: "Festanaaa",
  description: "Eventos brasileiros no Japão",
};


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className="overflow-hidden bg-[#050b1a] text-white">
        {children}
      </body>
    </html>
  );
}


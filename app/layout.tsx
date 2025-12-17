import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: "Trip or Food",
  description: "Trip or Food",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header />
          <main className="min-h-[calc(100vh-96px)] my-14">
            {children}
          </main>
        <Footer />
      </body>
    </html>
  );
}

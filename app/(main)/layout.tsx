import type { Metadata } from "next";
import Navbar from "@/components/layouts/navbar";
import Footer from "@/components/layouts/footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Navbar />
      <main className="w-full bg-surface pt-[72px]">{children}</main>
      <Footer />
    </>
  );
}

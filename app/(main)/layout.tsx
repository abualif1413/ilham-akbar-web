import type { Metadata } from "next";
import Navbar from "@/components/layouts/navbar";
import Footer from "@/components/layouts/footer";

export const metadata: Metadata = {
  title: "Ilham Akbar | Senior Full-Stack Engineer",
  description:
    "Senior full-stack engineer focused on frontend architecture, accessibility, and production AI systems.",
};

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

import NextTopLoader from "nextjs-toploader";
import Navbar from "@/components/layouts/navbar";
import Footer from "@/components/layouts/footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <NextTopLoader
        color="#b45309"
        initialPosition={0.08}
        crawlSpeed={200}
        height={3}
        showSpinner={false}
      />
      <Navbar />
      <main className="w-full bg-surface pt-[72px]">{children}</main>
      <Footer />
    </>
  );
}

import NextTopLoader from "nextjs-toploader";
import { Analytics } from "@vercel/analytics/next";
import Navbar from "@/components/layouts/navbar";
import Footer from "@/components/layouts/footer";
import dynamic from "next/dynamic";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const AIAssistant = dynamic(
    () => import("../../components/shared/ai-assistant"),
    {
      loading: () => (
        <p className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 font-sans">
          Loading AI assistant...
        </p>
      ),
    },
  );
  return (
    <>
      <Analytics />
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
      <AIAssistant />
    </>
  );
}

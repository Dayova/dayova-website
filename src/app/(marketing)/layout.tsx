import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

export default function MarketingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header />
      <main className="dayova-marketing">{children}</main>
      <Footer />
    </>
  );
}

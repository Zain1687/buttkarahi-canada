import Footer from "@/components/layout/Footer";
import PageWrapper from "@/components/layout/PageWrapper";
import Menu from "@/components/layout/menu/Menu";
import Products from "@/components/layout/menu/Products";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Menu - Butt Karahi",
  description:
    "Explore the delicious menu at Butt Karahi. Discover our specialties and enjoy authentic flavors!",
  icons: {
    icon: "/NewlogoButtkarahi.ico",
  },
  alternates: {
    canonical: "https://www.buttkarahicanada.com/new-menu",
  },
};
export default function MenuPage() {
  return (
    <PageWrapper className="bg-neutral-900">
      <Products pb="xl" />
      <Menu pt="xl" pb="xl" />
      <Footer />
    </PageWrapper>
  );
}

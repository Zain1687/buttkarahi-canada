import About from "@/components/layout/About";
import Footer from "@/components/layout/Footer";
import PageWrapper from "@/components/layout/PageWrapper";
import React from "react";
import RamadanMenu from "@/components/layout/ramadan/RamadanMenu";
import { Metadata } from "next";

export const metadata:Metadata = {
  title: "Ramadan IFtar and Sehar Menu - Butt Karahi",
  description:
    "Discover Butt Karahi's special Ramadan Iftar and Sehri menu with delicious, traditional dishes perfect for your fast",
  icons: {
    icon: "/NewlogoButtkarahi.ico",
  },
alternates: {
    canonical: 'https://www.buttkarahicanada.com/ramadan-menu',
}
}
const page = () => {
  return (
    <PageWrapper className="bg-neutral-900">

      <RamadanMenu pt="xl" pb="xl" />
      <About />
      <Footer />
    </PageWrapper>
  );
};

export default page;

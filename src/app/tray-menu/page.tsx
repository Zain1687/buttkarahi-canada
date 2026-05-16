import About from "@/components/layout/About";
import Footer from "@/components/layout/Footer";
import PageWrapper from "@/components/layout/PageWrapper";
import PartyOrder from "@/components/party/PartyOrder";
import React from "react";
import { Metadata } from "next";

export const metadata:Metadata = {
  title: "Catering and Party Orders - Butt Karahi",
  description:
    "Order catering and party services from Butt Karahi. Enjoy our delicious dishes for any event!",
  icons: {
    icon: "/NewlogoButtkarahi.ico",
  },
alternates: {
    canonical: 'https://www.buttkarahicanada.com/tray-menu',
}
}
const page = () => {
  return (
    <PageWrapper className="bg-neutral-900">
      <PartyOrder pt="xl" pb="xl" />
      <About />
      <Footer />
    </PageWrapper>
  );
};

export default page;

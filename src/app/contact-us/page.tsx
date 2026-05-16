import Contact from "@/components/layout/Contact";
import Footer from "@/components/layout/Footer";
import PageWrapper from "@/components/layout/PageWrapper";
import OpeningHours from "@/components/OpeningHours";
import { Metadata } from "next";

export const metadata:Metadata = {
  title: "Contact Us - Butt Karahi",
  description:
    "Get in touch with Butt Karahi. Find our contact details and opening hours.",
  icons: {
    icon: "/NewlogoButtkarahi.ico",
  },
alternates: {
    canonical: 'https://www.buttkarahicanada.com/contact-us',
}
}

export default function ContactPage() {
  return (
    <PageWrapper className="bg-light-ivory">
      <OpeningHours />
      <Contact />
      <Footer />
    </PageWrapper>
  );
}

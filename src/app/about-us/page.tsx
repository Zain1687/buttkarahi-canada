import AboutExtended from "@/components/layout/AboutExtended";
import DividerSharp from "@/components/layout/DividerSharp";
import Footer from "@/components/layout/Footer";
import JoinUs from "@/components/layout/JoinUs";
import PageWrapper from "@/components/layout/PageWrapper";
import { Testimonials } from "@/components/layout/Testimonials";
import CeoMessage from "@/components/CeoMessage";
import { Metadata } from "next";
export const metadata:Metadata = {
  title: "About Us - Butt Karahi",
  description:
    "Learn more about Butt Karahi, our team, and read testimonials from our valued customers.",
  icons: {
    icon: "/NewlogoButtkarahi.ico",
  },
alternates: {
    canonical: 'https://www.buttkarahicanada.com/about-us',
}
}
export default function AboutPage() {
  return (
    <PageWrapper className="bg-light-ivory">
      <AboutExtended />
      <DividerSharp />
      <JoinUs />
      {/* <Team /> */}
      <CeoMessage />
      <Testimonials />
      <Footer />
    </PageWrapper>
  );
}

import Hero from "@/components/layout/Hero";
import Footer from "@/components/layout/Footer";
import PageWrapper from "@/components/layout/PageWrapper";
import LocationSlider from "@/components/layout/LocationSlider";
import Categories from "@/components/layout/Categories";
import OrderBanner from "@/components/layout/OrderBanner";
import SocialMediagallery from "@/components/layout/SocialMediagallery";
import FeatureOn from "@/components/layout/FeatureOn";
import DividerSharp from "@/components/layout/DividerSharp";
import Banner from "@/components/layout/Banner";
import CelebsReviews from "@/components/layout/CelebsReviews";
import BannerModal from "@/components/BannerModal";
import { Metadata } from "next";

// import CelebsVideos from "@/components/layout/CelebsVideos";
export const metadata: Metadata = {
  title: "Butt Karahi - Authentic Punjabi Flavors",
  description:
    "Discover authentic Punjabi flavors at Butt Karahi in Pickering, Canada. Enjoy 100% halal meat, fresh ingredients, and time-honored recipes in a welcoming atmosphere.",
  icons: {
    icon: "/NewlogoButtkarahi.ico",
  },
  other: {
    "google-site-verification": "_CnYk6bQsB5bNfdtOWP7jmhw33exMYuD5d3jEYsWs5w",
  },
  alternates: {
    canonical: "https://www.buttkarahicanada.com/",
  },
};
export default function Home() {
  return (
    <PageWrapper className="overflow-x-hidden">
      <Hero />
      <LocationSlider />
      <Categories pt="xl" />
      <OrderBanner />
      <SocialMediagallery />
      <FeatureOn />
      <DividerSharp />
      {/* <Products /> */}
      <CelebsReviews />
      {/* <CelebsVideos /> */}
      <Banner />
      <Footer />
      <BannerModal />
      {/* <CookieConsentBanner /> */}
    </PageWrapper>
  );
}

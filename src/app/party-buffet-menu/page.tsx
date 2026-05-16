import About from "@/components/layout/About";
import CateringMenu from "@/components/layout/catering/CateringMenu";
import Footer from "@/components/layout/Footer";
import PageWrapper from "@/components/layout/PageWrapper";
import VideoGallery from "@/components/VideoGallery";
import React from "react";
import Head from "next/head"; // Import Head from Next.js

const page = () => {
  return (
    <PageWrapper className="bg-neutral-900">
      <Head>
        <title>Catering and Video Gallery - Butt Karahi</title>
        <meta
          name="description"
          content="Explore our catering options and watch videos showcasing our delicious offerings at Butt Karahi."
        />
        <link rel="canonical" href="https://buttkarahi.com/catering-gallery" />
      </Head>

      <VideoGallery />
      <CateringMenu pb="xl" />
      <About />
      <Footer />
    </PageWrapper>
  );
};

export default page;

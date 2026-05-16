import Image from "next/image";
import Button from "@/components/ui/Button";
import Link from "next/link";
import ScrollAnimated from "./ScrollAnimated";
import About2 from "@/public/about/images (1).jpg";
import About1 from "@/public/about/Karahi2.jpg";

export default function About() {
  return (
    <>
      <section id="About" className="bg-light-ivory py-section">
        <ScrollAnimated variant="left" className="container container--sm">
          <div className="flex flex-col items-center gap-16 md:grid md:grid-cols-2">
            <ScrollAnimated
              variant="right"
              className="font-light text-neutral-800 sm:text-lg"
            >
              <h2 className="relative mb-4 font-bold heading-second text-neutral-900">
                <span className="relative z-10">About us</span>
                {/* <span className="absolute -left-2 -bottom-4 z-1">
                  <BrushSVG width={200} height={50} />
                </span> */}
              </h2>

              <p className="mb-2 text-lg font-bold">
                Serving best Karahi and BBQ&apos;s since 1979
              </p>
              <p className="text-base">
                The authentic and special taste of Karahi Butt Karahi roots from
                the Pakistani roots hailing from the famous Butt Family.
              </p>
              <div className="flex flex-row gap-4 mt-6">
                <Link href="/about-us">
                  <Button variant="primary">Learn more</Button>
                </Link>
              </div>
            </ScrollAnimated>
            <div className="grid grid-cols-2 gap-4">
              <div className="w-full mb-8 rounded-lg">
                <Image
                  className="relative z-10 object-cover w-full h-full rounded-custom"
                  width={284}
                  height={434}
                  priority
                  src={About2}
                  alt="Chef working on a dish"
                />
              </div>
              <div className="relative w-full mt-4 rounded-lg lg:mt-10">
                <Image
                  className="relative z-10 object-cover w-full h-full rounded-custom"
                  width={284}
                  height={434}
                  src={About1}
                  alt=""
                  priority
                />
              </div>
            </div>
          </div>
        </ScrollAnimated>
      </section>
    </>
  );
}

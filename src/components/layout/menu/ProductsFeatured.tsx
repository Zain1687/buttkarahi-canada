import React from "react";
import Product from "../../modules/Product/Product";
import chickenKarahi from "@/public/bento/chickenkarahi.png";
import beefkarahi from "@/public/bento/beefkarahi.png";
import goatkarahi from "@/public/bento/goatkarahi.png";
import lambkarahi from "@/public/bento/lambkarahi.png";
import paneerkarahi from "@/public/bento/paneerkarahi.png";
import daal from "@/public/bento/daal.png";
import ZigzagSVG from "@/components/svg/ZigzagSVG";
import clsx from "clsx";
import { paddingBot, paddingTop } from "@/utils/props";

const products = [
  {
    id: 1,
    price: 38,
    category: "karahi",
    imgScr: chickenKarahi,
    title: "Chicken Karahi",
    description:
      "Succulent Chicken Karahi: Juicy pieces, melded with aromatic spices, create an unforgettable culinary experience.",
  },
  {
    id: 2,
    price: 42,
    category: "karahi",
    imgScr: beefkarahi,
    title: "Tonkotsu  karahi",
    description:
      "Rich pork broth, pork belly, soft-boiled egg, bamboo shoots, green onions",
  },
  {
    id: 3,
    price: 44,
    category: "karahi",
    imgScr: goatkarahi,
    title: "Miso karahi",
    description:
      "Miso-based broth, ground pork, corn, butter, bean sprouts, chives",
  },
  {
    id: 4,
    price: 48,
    category: "karahi",
    imgScr: lambkarahi,
    title: "Spicy Seafood karahi",
    description: "Spicy broth, mixed seafood, mushrooms, bok choy, red ginger",
  },
  {
    id: 5,
    price: 48,
    category: "karahi",
    imgScr: paneerkarahi,
    title: "Spicy Seafood karahi",
    description: "Spicy broth, mixed seafood, mushrooms, bok choy, red ginger",
  },
  {
    id: 6,
    price: 48,
    category: "karahi",
    imgScr: daal,
    title: "Spicy Seafood karahi",
    description: "Spicy broth, mixed seafood, mushrooms, bok choy, red ginger",
  },
];

type Props = {
  pb?: "md" | "xl";
  pt?: "md" | "xl";
};

export default function ProductsFeatured({ pb = "md", pt = "md" }: Props) {
  return (
    <section
      id="ProductsFeatured"
      className={clsx("bg-neutral-900", paddingTop[pt], paddingBot[pb])}
    >
      <div className="container container--sm">
        <div className="mx-auto">
          <h1 className="relative mb-4 heading-second text-neutral-200">
            <span className="relative z-10">Featured</span>
          </h1>
          <ZigzagSVG />

          {/* TODO - change to slider */}
          <section className="mt-8 space-y-8 lg:mt-12">
            {products.map(({ id, price, imgScr, title, description }) => {
              return (
                <Product
                  key={id}
                  price={price}
                  imgSrc={imgScr}
                  title={title}
                  description={description}
                />
              );
            })}
          </section>
        </div>
      </div>
    </section>
  );
}

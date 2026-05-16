import Image from "next/image";
import Image2 from "@/public/about/buttkarahi2.jpg";
import Image6 from "@/public/about/buttkarahi.jpg";

export default function AboutExtended() {
  return (
    <>
      <section id="AboutExtended" className="bg-light-ivory py-section">
        <div className="container container--xs">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="relative overflow-hidden shadow-lg rounded-custom--lg animate-fadeIn">
              <Image
                className="self-end object-cover w-full h-full transition-transform duration-300 rounded-custom--lg hover:scale-105"
                width={384}
                height={256}
                src={Image2}
                loading="lazy"
                alt="Authentic Punjabi Dish"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60 rounded-custom--lg"></div>
            </div>

            <div className="p-8 delay-200 bg-white shadow-md lg:p-16 rounded-custom--lg animate-fadeIn">
              <h1 className="mb-4 font-bold tracking-tight heading-second text-neutral-900 text-accent">
                Welcome to Butt Karahi
              </h1>
              <div className="space-y-4 text-neutral-600">
                <p className="text-lg font-semibold text-neutral-800">
                  Experience the Heart of Punjab in Canada!
                </p>
                <p>
                  Dive into the lively world of Butt Karahi, where each dish
                  offers a journey to the heart of Punjab. We’re committed to
                  bringing the essence of traditional Pakistani cuisine to your
                  plate.
                </p>
                <p className="text-lg font-semibold text-neutral-800">
                  Explore Our Authentic Dishes
                </p>
                <p>
                  Using 100% halal meat and hand-picked spices, each dish is
                  crafted with care, from our sizzling karahis to BBQ.
                </p>
              </div>
            </div>

            <div className="p-8 bg-white shadow-md lg:p-16 rounded-custom--lg animate-fadeIn delay-400">
              <h2 className="mb-4 font-bold tracking-tight heading-second text-neutral-900 text-accent">
                Why Choose Butt Karahi?
              </h2>
              <div className="space-y-4 text-neutral-600">
                <p className="flex items-start">
                  <span className="mr-2 text-accent">🌶️</span>
                  <span>
                    <span className="text-lg font-semibold">
                      Authentic Recipes:
                    </span>{" "}
                    Experience Pakistan rich flavors with traditional recipes.
                  </span>
                </p>
                <p className="flex items-start">
                  <span className="mr-2 text-accent">🥩</span>
                  <span>
                    <span className="text-lg font-semibold">
                      100% Halal & Fresh Ingredients:
                    </span>{" "}
                    Ethical meals with halal meat and fresh spices.
                  </span>
                </p>
                <p className="flex items-start">
                  <span className="mr-2 text-accent">🍲</span>
                  <span>
                    <span className="text-lg font-semibold">Diverse Menu:</span>{" "}
                    Karahis, tandoori, BBQ – a menu for every taste.
                  </span>
                </p>
                <p className="flex items-start">
                  <span className="mr-2 text-accent">👨‍👩‍👧‍👦</span>
                  <span>
                    <span className="text-lg font-semibold">
                      Family-Friendly Atmosphere:
                    </span>{" "}
                    A warm space for families and friends to gather.
                  </span>
                </p>
                <p className="flex items-start">
                  <span className="mr-2 text-accent">🍽️</span>
                  <span>
                    <span className="text-lg font-semibold">
                      Culinary Adventure Awaits:
                    </span>{" "}
                    Explore the diverse flavors of Pakistani cuisine.
                  </span>
                </p>
              </div>
            </div>

            <div className="relative overflow-hidden shadow-lg rounded-custom--lg animate-fadeIn delay-600">
              <Image
                className="object-cover w-full h-full transition-transform duration-300 rounded-custom--lg hover:scale-105"
                width={384}
                height={356}
                src={Image6}
                loading="lazy"
                alt="Delicious Pakistani Cuisine"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60 rounded-custom--lg"></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

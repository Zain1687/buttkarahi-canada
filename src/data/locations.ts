import MississaugaImg from "@/public/locations/LM.jpg";
import PickeringImg from "@/public/locations/LP.jpg";
import RidgewayImg from "@/public/locations/LR.webp";

export type LocationInfo = {
  id: "mississauga" | "pickering" | "ridgeway";
  name: string;
  visitTitle: string;
  visitSubtitle: string;
  addressLines: string[];
  mapUrl: string;
  mapEmbedUrl: string;
  phoneHref: string;
  phoneDisplay: string;
  whatsappHref: string;
  whatappDisplay?: string;
  hours?: { day: string; hours: string }[];
  image?: StaticImageData;
};

import type { StaticImageData } from "next/image";

export const LOCATIONS: LocationInfo[] = [
  {
    id: "mississauga",
    name: "Mississauga",
    visitTitle: "Visit Our Mississauga Branch",
    visitSubtitle: "Experience fine dining at our Mississauga location.",
    addressLines: [
      "3015 Winston Churchill Blvd",
      "Mississauga, ON L5L 2V8, Canada",
    ],
    mapUrl: "https://maps.app.goo.gl/aa3PftwbgrrVbDze8",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2892.9565464251373!2d-79.68494002337489!3d43.52409886077054!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b43a539c2bb65%3A0xf9f4bd467646b074!2s3015%20Winston%20Churchill%20Blvd%2C%20Mississauga%2C%20ON%20L5L%202V8%2C%20Canada!5e0!3m2!1sen!2s!4v1767881811604!5m2!1sen!2s",
    phoneHref: "tel:+14164945477",
    phoneDisplay: "+1 416-494-5477",
    whatsappHref: "https://wa.me/14165274145",
    whatappDisplay: "+1 416-527-4145 (Only Texts)",
    image: MississaugaImg,
    // hours: [
    //   { day: "Monday", hours: "12 PM - 10 PM" },
    //   { day: "Tuesday", hours: "12 PM - 10 PM" },
    //   { day: "Wednesday", hours: "12 PM - 10 PM" },
    //   { day: "Thursday", hours: "12 PM - 10 PM" },
    //   { day: "Friday", hours: "12 PM - 10 PM" },
    //   { day: "Saturday", hours: "12 PM - 10 PM" },
    //   { day: "Sunday", hours: "12 PM - 10 PM" },
    // ],
    hours: [
      { day: "Mon - Thu", hours: "12 PM - 11 PM" },
      { day: "Fri - Sat", hours: "12 PM - 12 AM" },
    ],
  },
  {
    id: "pickering",
    name: "Pickering",
    visitTitle: "Find Us at Our Pickering Branch",
    visitSubtitle: "Enjoy a delicious meal in Pickering.",
    addressLines: ["820 Kingston Rd Pickering,", "ON L1V 1A8, Canada"],
    mapUrl: "https://maps.app.goo.gl/y1KyTW7Ui5A4qJ1t8",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2878.5897450486614!2d-79.11400852336303!3d43.822868441440015!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4d935665d8b03%3A0xf6e7b188f339621e!2s820%20Kingston%20Rd%2C%20Pickering%2C%20ON%20L1V%201A8%2C%20Canada!5e0!3m2!1sen!2s!4v1767881990474!5m2!1sen!2s",
    phoneHref: "tel:+19058390002",
    phoneDisplay: "+1 905-839-0002",
    whatsappHref: "https://wa.me/14165501261",
    whatappDisplay: "+1 416-550-1261 (Only Texts)",
    image: PickeringImg,
    // hours: [
    //   { day: "Monday", hours: "12 PM - 10 PM" },
    //   { day: "Tuesday", hours: "12 PM - 10 PM" },
    //   { day: "Wednesday", hours: "12 PM - 10 PM" },
    //   { day: "Thursday", hours: "12 PM - 10 PM" },
    //   { day: "Friday", hours: "12 PM - 10 PM" },
    //   { day: "Saturday", hours: "12 PM - 10 PM" },
    //   { day: "Sunday", hours: "12 PM - 10 PM" },
    // ],
    hours: [
      { day: "Mon - Thu", hours: "12 PM - 11 PM" },
      { day: "Fri - Sat", hours: "12 PM - 12 AM" },
    ],
  },
  {
    id: "ridgeway",
    name: "Ridgeway Plaza",
    visitTitle: "Visit Our Ridgeway Plaza",
    visitSubtitle:
      "Enjoy our Ridgeway Plaza spot for the same great flavors and service.",
    addressLines: [
      "Ridgeway Plaza, Building B, Unit #15",
      "3960 Eglinton Ave West, Mississauga, ON L5M 2R9",
    ],
    mapUrl:
      "https://www.google.com/maps?q=3960+Eglinton+Ave+West+Unit+15+Mississauga+ON+L5M+2R9",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2892.380742686013!2d-79.73324122382934!3d43.53610467110782!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b427259053fd7%3A0xe4e8a4b9e36016b5!2s3960%20Eglinton%20Ave%20W%20%2315%2C%20Mississauga%2C%20ON%20L5M%202R9%2C%20Canada!5e0!3m2!1sen!2s!4v1767882161420!5m2!1sen!2s",
    phoneHref: "tel:+19056072626",
    phoneDisplay: "+1 905-607-2626",
    whatsappHref: "",
    whatappDisplay: "",
    image: RidgewayImg,
    // hours: [
    //   { day: "Monday", hours: "3 PM - 12 AM" },
    //   { day: "Tuesday", hours: "3 PM - 12 AM" },
    //   { day: "Wednesday", hours: "3 PM - 12 AM" },
    //   { day: "Thursday", hours: "3 PM - 12 AM" },
    //   { day: "Friday", hours: "3 PM - 12 AM" },
    //   { day: "Saturday", hours: "3 PM - 12 AM" },
    //   { day: "Sunday", hours: "3 PM - 12 AM" },
    // ],

    hours: [{ day: "Mon - Sun", hours: "3 PM - 12 AM" }],
  },
];

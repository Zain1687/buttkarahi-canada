import type { MetadataRoute } from "next";

const links = [
  { id: 0, title: "Home", path: "/" },
  { id: 1, title: "Menu", path: "/new-menu" },
  { id: 3, title: "Tray Menu", path: "/tray-menu" },
  { id: 4, title: "Ramadan Menu", path: "/ramadan-menu" },
  { id: 2, title: "Buffet Menu", path: "/party-buffet-menu" },
  { id: 5, title: "About Us", path: "/about-us" },
  { id: 6, title: "Contact Us", path: "/contact-us" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.buttkarahicanada.com";

  return links.map((link) => ({
    url: `${baseUrl}${link.path}`,
    lastModified: new Date(),
    changeFrequency: "monthly", // Adjust based on your needs
    priority: link.path === "/" ? 1.0 : 0.8, // Higher priority for the homepage
  }));
}

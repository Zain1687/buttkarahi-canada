const config = {
  siteUrl: "https://www.buttkarahicanada.com",
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [
      { userAgent: "*", disallow: "/private/" },
      { userAgent: "*", allow: "/" },
    ],
  },
};

module.exports = config;

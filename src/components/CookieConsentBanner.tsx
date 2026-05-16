"use client";
import { useCookieConsent } from "@/context/CookieConsentContext";
import Button from "./ui/Button";

const CookieConsentBanner = () => {
  const { hasAcceptedCookies, acceptCookies, declineCookies } =
    useCookieConsent();

  // Hide banner if user has made any choice (either accepted or declined)
  if (hasAcceptedCookies !== null) return null;

  return (
    <div className="fixed bottom-0 left-0 z-50 w-full p-4 text-white bg-gray-800">
      <div className="flex flex-col items-center justify-center md:flex-row md:justify-between">
        <span className="mb-4 text-center md:mb-0">
          We use cookies to enhance your browsing experience, serve personalised
          ads or content, and analyse our traffic. By clicking
          &quot;Accept&quot;, you consent to our use of cookies.
        </span>
        <div className="flex gap-4">
          <Button variant="primary" onClick={acceptCookies}>
            Accept
          </Button>
          <Button variant="neutral" onClick={declineCookies}>
            Decline
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CookieConsentBanner;

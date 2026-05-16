"use client";
import React, { createContext, useContext, useEffect, useState } from "react";

interface CookieConsentContextType {
  hasAcceptedCookies: boolean | null; // null = no decision yet
  acceptCookies: () => void;
  declineCookies: () => void;
}

const CookieConsentContext = createContext<
  CookieConsentContextType | undefined
>(undefined);

export const useCookieConsent = () => {
  const context = useContext(CookieConsentContext);
  if (!context) {
    throw new Error(
      "useCookieConsent must be used within CookieConsentProvider"
    );
  }
  return context;
};

export const CookieConsentProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [hasAcceptedCookies, setHasAcceptedCookies] = useState<boolean | null>(
    null
  );

  useEffect(() => {
    // Only check for explicit acceptance
    const consent = localStorage.getItem("cookieConsent");
    if (consent === "true") {
      setHasAcceptedCookies(true);
    } else {
      // If not explicitly accepted, reset to null
      setHasAcceptedCookies(null);
      localStorage.removeItem("cookieConsent"); // Clear any existing value
    }
  }, []);

  const acceptCookies = () => {
    setHasAcceptedCookies(true);
    localStorage.setItem("cookieConsent", "true");
  };

  const declineCookies = () => {
    setHasAcceptedCookies(false); // Reset to null instead of false
    localStorage.removeItem("cookieConsent"); // Remove from localStorage
  };

  return (
    <CookieConsentContext.Provider
      value={{ hasAcceptedCookies, acceptCookies, declineCookies }}
    >
      {children}
    </CookieConsentContext.Provider>
  );
};

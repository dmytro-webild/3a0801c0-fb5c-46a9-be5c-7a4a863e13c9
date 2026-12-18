"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cookie, ShieldCheck, ChevronDown, ChevronUp, Check, X } from "lucide-react";

const STORAGE_KEY = "bona_labs_cookie_consent";

interface CookiePreferences {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
  timestamp: string;
}

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [preferences, setPreferences] = useState({
    essential: true,
    analytics: true,
    marketing: false,
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        // Delay slightly for smooth entrance after initial page load
        const timer = setTimeout(() => setIsVisible(true), 1000);
        return () => clearTimeout(timer);
      }
    } catch {
      setIsVisible(true);
    }
  }, []);

  const saveConsent = (prefs: { essential: boolean; analytics: boolean; marketing: boolean }) => {
    const data: CookiePreferences = {
      ...prefs,
      timestamp: new Date().toISOString(),
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage errors in restricted contexts
    }
    setIsVisible(false);
  };

  const handleAcceptAll = () => {
    saveConsent({ essential: true, analytics: true, marketing: true });
  };

  const handleEssentialOnly = () => {
    saveConsent({ essential: true, analytics: false, marketing: false });
  };

  const handleSaveCustom = () => {
    saveConsent(preferences);
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.96 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:bottom-6 z-50 md:max-w-md w-auto"
        role="dialog"
        aria-labelledby="cookie-consent-title"
        aria-describedby="cookie-consent-description"
      >
        <div className="card rounded p-5 md:p-6 shadow-xl border border-foreground/10 text-foreground relative overflow-hidden backdrop-blur-md">
          {/* Subtle ambient primary accent glow matching site theme */}
          <div className="absolute -top-12 -right-12 w-28 h-28 bg-primary-cta/15 rounded-full blur-2xl pointer-events-none" />

          {/* Banner Header */}
          <div className="flex items-start justify-between gap-3 mb-3 relative z-10">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 card rounded flex items-center justify-center text-primary-cta shrink-0 bg-primary-cta/10">
                <Cookie className="w-5 h-5 text-primary-cta" />
              </div>
              <div>
                <h3 id="cookie-consent-title" className="text-base font-semibold tracking-tight text-foreground">
                  Cookie & Privacy Settings
                </h3>
                <p className="text-xs text-foreground/75 font-medium">Bona Labs Healthcare AI</p>
              </div>
            </div>
            <button
              onClick={handleEssentialOnly}
              className="p-1 text-foreground/50 hover:text-foreground rounded transition-colors"
              aria-label="Close cookie consent banner"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Description */}
          <p id="cookie-consent-description" className="text-xs leading-relaxed text-foreground/75 mb-4 relative z-10">
            We use cookies to ensure optimal performance of our healthcare AI appointment automation platform, analyze site usage, and support security and HIPAA compliance workflows.
          </p>

          {/* Custom Preferences Panel */}
          {showDetails && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="mb-4 pt-3 border-t border-foreground/10 space-y-2.5 text-xs relative z-10"
            >
              <div className="flex items-center justify-between p-3 card rounded bg-background/60">
                <div className="space-y-0.5">
                  <div className="font-semibold flex items-center gap-1.5 text-foreground">
                    <ShieldCheck className="w-3.5 h-3.5 text-primary-cta" /> Essential & Security
                  </div>
                  <p className="text-[11px] text-foreground/75">Required for session safety & core AI services.</p>
                </div>
                <span className="text-[10px] font-semibold uppercase px-2.5 py-0.5 card rounded text-primary-cta bg-primary-cta/10">
                  Always On
                </span>
              </div>

              <div className="flex items-center justify-between p-3 card rounded bg-background/60">
                <div className="space-y-0.5">
                  <div className="font-semibold text-foreground">Analytics & Performance</div>
                  <p className="text-[11px] text-foreground/75">Helps us refine agent scheduling performance.</p>
                </div>
                <input
                  type="checkbox"
                  checked={preferences.analytics}
                  onChange={(e) => setPreferences((p) => ({ ...p, analytics: e.target.checked }))}
                  className="w-4 h-4 rounded accent-primary-cta cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between p-3 card rounded bg-background/60">
                <div className="space-y-0.5">
                  <div className="font-semibold text-foreground">Marketing & Outreach</div>
                  <p className="text-[11px] text-foreground/75">Tailors info for healthcare administrators.</p>
                </div>
                <input
                  type="checkbox"
                  checked={preferences.marketing}
                  onChange={(e) => setPreferences((p) => ({ ...p, marketing: e.target.checked }))}
                  className="w-4 h-4 rounded accent-primary-cta cursor-pointer"
                />
              </div>
            </motion.div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2 pt-1 relative z-10">
            {showDetails ? (
              <button
                type="button"
                onClick={handleSaveCustom}
                className="flex-1 primary-button text-primary-cta-text h-9 px-4 text-xs font-semibold rounded flex items-center justify-center gap-1.5 cursor-pointer hover:opacity-95 transition-transform active:scale-[0.99]"
              >
                <Check className="w-3.5 h-3.5" /> Save Preferences
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleAcceptAll}
                  className="flex-1 primary-button text-primary-cta-text h-9 px-4 text-xs font-semibold rounded flex items-center justify-center gap-1 cursor-pointer hover:opacity-95 transition-transform active:scale-[0.99]"
                >
                  Accept All
                </button>
                <button
                  type="button"
                  onClick={handleEssentialOnly}
                  className="secondary-button text-secondary-cta-text h-9 px-3.5 text-xs font-semibold rounded flex items-center justify-center cursor-pointer hover:opacity-90 transition-transform active:scale-[0.99]"
                >
                  Essential Only
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => setShowDetails(!showDetails)}
              className="text-xs font-semibold text-foreground/75 hover:text-foreground flex items-center gap-1 px-2.5 py-1.5 rounded transition-colors"
            >
              {showDetails ? (
                <>Less <ChevronUp className="w-3 h-3" /></>
              ) : (
                <>Customize <ChevronDown className="w-3 h-3" /></>
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

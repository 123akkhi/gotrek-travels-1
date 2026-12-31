import React, { useState, useEffect, useRef, memo, useCallback } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Gift,
  Snowflake,
  Mountain
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useLanguage, Language } from "../context/LanguageContext";
import { getDestinationBlurPlaceholder } from "../utils/blurPlaceholders";

interface HeroSliderProps {
  onOpenInquiry: (destination?: string) => void;
  onOpenAiConsultant: () => void;
  onSelectDestination?: (slug: string) => void;
  onOpenWishesPopup?: () => void;
  compactTopPadding?: boolean;
}

interface BannerSlide {
  id: string;
  shortTitle: Record<Language, string>;
  priceLabel: Record<Language, string>;
  kicker: Record<Language, string>;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  cta: Record<Language, string>;
  viewLabel: Record<Language, string>;
  image: string;
  fallbackImage?: string;
  objectPosition?: string;
  blurDataURL?: string;
  destinationSlug: string;
  inquiryName: string;
}

const SLIDE_DURATION_MS = 8000;

const BANNER_SLIDES: BannerSlide[] = [
  {
    id: "adi-kailash-2027",
    shortTitle: {
      en: "Adi Kailash",
      hi: "आदि कैलाश",
      gu: "આદિ કૈલાશ",
      mr: "आदि कैलास",
      bn: "আদি কৈলাশ"
    },
    priceLabel: {
      en: "From ₹25,000",
      hi: "₹25,000 से",
      gu: "₹25,000 થી",
      mr: "₹25,000 पासून",
      bn: "₹২৫,০০০ থেকে"
    },
    kicker: {
      en: "2027 Season · From ₹25,000",
      hi: "2027 सीज़न · ₹25,000 से",
      gu: "2027 સીઝન · ₹25,000 થી",
      mr: "2027 सीझन · ₹25,000 पासून",
      bn: "২০২৭ সিজন · ₹২৫,০০০ থেকে"
    },
    title: {
      en: "Adi Kailash & Om Parvat",
      hi: "आदि कैलाश और ॐ पर्वत",
      gu: "આદિ કૈલાશ અને ૐ પર્વત",
      mr: "आदि कैलास आणि ॐ पर्वत",
      bn: "আদি কৈলাশ ও ওঁ পর্বত"
    },
    subtitle: {
      en: "6D/5N Ex Kathgodam · 100% Indian route",
      hi: "6 दिन / 5 रातें काठगोदाम से · 100% भारतीय मार्ग",
      gu: "6 દિવસ / 5 રાત કાઠગોદામથી · 100% ભારતીય માર્ગ",
      mr: "6 दिवस / 5 रात्री काठगोदामहून · 100% भारतीय मार्ग",
      bn: "৬ দিন / ৫ রাত কাঠগোদাম থেকে · ১০০% ভারতীয় পথ"
    },
    cta: {
      en: "Book 2027",
      hi: "2027 बुक करें",
      gu: "2027 બુક કરો",
      mr: "2027 बुक करा",
      bn: "২০২৭ বুক করুন"
    },
    viewLabel: {
      en: "View Itinerary",
      hi: "यात्रा विवरण",
      gu: "યાત્રા વિગત",
      mr: "यात्रा तपशील",
      bn: "ভ্রমণসূচি দেখুন"
    },
    image: "/images/destinations/adi-kailash3.webp",
    fallbackImage: "/images/destinations/kailash-mansarovar.webp",
    objectPosition: "center 36%",
    blurDataURL: getDestinationBlurPlaceholder("adi-kailash"),
    destinationSlug: "adi-kailash",
    inquiryName: "Adi Kailash & Om Parvat 2027"
  },
  {
    id: "kailash-mansarovar-2027",
    shortTitle: {
      en: "Kailash Mansarovar",
      hi: "कैलाश मानसरोवर",
      gu: "કૈલાશ માનસરોવર",
      mr: "कैलास मानसरोवर",
      bn: "কৈলাশ মানস সরোবর"
    },
    priceLabel: {
      en: "₹2,55,000 + GST",
      hi: "₹2,55,000 + GST",
      gu: "₹2,55,000 + GST",
      mr: "₹2,55,000 + GST",
      bn: "₹২,৫৫,০০০ + GST"
    },
    kicker: {
      en: "9 Fixed Batches · May to Sep 2027",
      hi: "9 निर्धारित बैच · मई से सितंबर 2027",
      gu: "9 નિર્ધારિત બેચ · મે થી સપ્ટેમ્બર 2027",
      mr: "9 निश्चित बॅच · मे ते सप्टेंबर 2027",
      bn: "৯টি ব্যাচ · মে থেকে সেপ্টেম্বর ২০২৭"
    },
    title: {
      en: "Kailash Mansarovar",
      hi: "कैलाश मानसरोवर",
      gu: "કૈલાશ માનસરોવર",
      mr: "कैलास मानसरोवर",
      bn: "কৈলাশ মানস সরোবর"
    },
    subtitle: {
      en: "15D/14N Ex Kathmandu · ₹2,55,000 + 5% GST",
      hi: "15 दिन / 14 रातें काठमांडू से · ₹2,55,000 + 5% GST",
      gu: "15 દિવસ / 14 રાત કાઠમંડુથી · ₹2,55,000 + 5% GST",
      mr: "15 दिवस / 14 रात्री काठमांडूहून · ₹2,55,000 + 5% GST",
      bn: "১৫ দিন / ১৪ রাত কাঠমান্ডু থেকে · ₹২,৫৫,০০০ + ৫% GST"
    },
    cta: {
      en: "Reserve Seat",
      hi: "सीट आरक्षित करें",
      gu: "સીટ અનામત કરો",
      mr: "सीट आरक्षित करा",
      bn: "আসন বুক করুন"
    },
    viewLabel: {
      en: "View Itinerary",
      hi: "यात्रा विवरण",
      gu: "યાત્રા વિગત",
      mr: "यात्रा तपशील",
      bn: "ভ্রমণসূচি দেখুন"
    },
    image: "/images/kailash/mount-kailash-south-face-gotrek-travels-desktop.webp",
    fallbackImage: "/images/kailash/mount-kailash-south-face-gotrek-travels-desktop.webp",
    objectPosition: "center 30%",
    blurDataURL: getDestinationBlurPlaceholder("kailash-lipulekh"),
    destinationSlug: "kailash-mansarovar",
    inquiryName: "Kailash Mansarovar Yatra 2027"
  },
  {
    id: "chardham-2027",
    shortTitle: {
      en: "Char Dham",
      hi: "चार धाम",
      gu: "ચાર ધામ",
      mr: "चार धाम",
      bn: "চার ধাম"
    },
    priceLabel: {
      en: "From ₹19,999",
      hi: "₹19,999 से",
      gu: "₹19,999 થી",
      mr: "₹19,999 पासून",
      bn: "₹১৯,৯৯৯ থেকে"
    },
    kicker: {
      en: "Starting May 2027 · From ₹19,999",
      hi: "मई 2027 से प्रारंभ · ₹19,999 से",
      gu: "મે 2027 થી શરૂ · ₹19,999 થી",
      mr: "मे 2027 पासून · ₹19,999 पासून",
      bn: "মে ২০২৭ থেকে · ₹১৯,৯৯৯ থেকে"
    },
    title: {
      en: "Char Dham Yatra",
      hi: "चार धाम यात्रा",
      gu: "ચાર ધામ યાત્રા",
      mr: "चार धाम यात्रा",
      bn: "চার ধাম যাত্রা"
    },
    subtitle: {
      en: "Yamunotri · Gangotri · Kedarnath · Badrinath",
      hi: "यमुनोत्री · गंगोत्री · केदारनाथ · बद्रीनाथ",
      gu: "યમુનોત્રી · ગંગોત્રી · કેદારનાથ · બદ્રીનાથ",
      mr: "यमुनोत्री · गंगोत्री · केदारनाथ · बद्रीनाथ",
      bn: "যমুনোত্রী · গঙ্গোত্রী · কেদারনাথ · বদ্রীনাথ"
    },
    cta: {
      en: "Book 2027",
      hi: "2027 बुक करें",
      gu: "2027 બુક કરો",
      mr: "2027 बुक करा",
      bn: "২০২৭ বুক করুন"
    },
    viewLabel: {
      en: "View Itinerary",
      hi: "यात्रा विवरण",
      gu: "યાત્રા વિગત",
      mr: "यात्रा तपशील",
      bn: "ভ্রমণসূচি দেখুন"
    },
    image: "/images/destinations/char-dham.webp",
    fallbackImage: "/images/destinations/kaialsh-mansarovar.webp",
    objectPosition: "center 28%",
    blurDataURL: getDestinationBlurPlaceholder("char-dham"),
    destinationSlug: "chardham-yatra",
    inquiryName: "Char Dham Yatra 2027"
  },
  {
    id: "darma-valley-2027",
    shortTitle: {
      en: "Darma Valley",
      hi: "दारमा घाटी",
      gu: "દારમા ઘાટી",
      mr: "दारमा खोरे",
      bn: "দারমা উপত্যকা"
    },
    priceLabel: {
      en: "From ₹20,000",
      hi: "₹20,000 से",
      gu: "₹20,000 થી",
      mr: "₹20,000 पासून",
      bn: "₹২০,০০০ থেকে"
    },
    kicker: {
      en: "Panchachuli Base Camp · From ₹20,000",
      hi: "पंचाचूली बेस कैंप · ₹20,000 से",
      gu: "પંચાચૂલી બેઝ કેમ્પ · ₹20,000 થી",
      mr: "पंचाचूली बेस कॅम्प · ₹20,000 पासून",
      bn: "পঞ্চচুল্লি বেস ক্যাম্প · ₹২০,০০০ থেকে"
    },
    title: {
      en: "Darma Valley",
      hi: "दारमा घाटी",
      gu: "દારમા ઘાટી",
      mr: "दारमा खोरे",
      bn: "দারমা উপত্যকা"
    },
    subtitle: {
      en: "5D/4N Ex Kathgodam · Quiet Kumaon peaks",
      hi: "5 दिन / 4 रातें काठगोदाम से · शांत कुमाऊं हिमालय",
      gu: "5 દિવસ / 4 રાત કાઠગોદામથી · શાંત કુમાઉં હિમાલય",
      mr: "5 दिवस / 4 रात्री काठगोदामहून · शांत कुमाऊं हिमालय",
      bn: "৫ দিন / ৪ রাত কাঠগোদাম থেকে · শান্ত কুমাওন হিমালয়"
    },
    cta: {
      en: "Plan Trek",
      hi: "ट्रैक बुक करें",
      gu: "ટ્રેક બુક કરો",
      mr: "ट्रॅक बुक करा",
      bn: "ট্রেক প্ল্যান করুন"
    },
    viewLabel: {
      en: "View Itinerary",
      hi: "यात्रा विवरण",
      gu: "યાત્રા વિગત",
      mr: "यात्रा तपशील",
      bn: "ভ্রমণসূচি দেখুন"
    },
    image: "/images/destinations/Darma-Valley.webp",
    fallbackImage: "/images/destinations/darma-valley1.webp",
    objectPosition: "center 44%",
    blurDataURL: getDestinationBlurPlaceholder("darma-valley"),
    destinationSlug: "darma-valley",
    inquiryName: "Darma Valley Trek 2027"
  }
];

interface HeroSnowflake {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
  variant: "a" | "b";
  bold?: boolean;
  blur?: string;
}

const HERO_SNOWFLAKES: HeroSnowflake[] = Array.from({ length: 72 }, (_, i) => {
  const layer = i % 3;
  const left = ((i * 13.7 + layer * 4.3) % 98) + 1;
  const variant: "a" | "b" = i % 2 === 0 ? "a" : "b";

  if (layer === 0) {
    return {
      id: i + 1,
      left: `${left.toFixed(1)}%`,
      size: 3 + (i % 2),
      duration: `${16 + (i % 6)}s`,
      delay: `-${((i * 2.3) % 18).toFixed(1)}s`,
      opacity: 0.72 + (i % 3) * 0.06,
      variant,
      bold: i % 2 === 0
    };
  }

  if (layer === 1) {
    return {
      id: i + 1,
      left: `${left.toFixed(1)}%`,
      size: 4.5 + (i % 3) * 0.8,
      duration: `${11 + (i % 5) * 1.1}s`,
      delay: `-${((i * 1.9) % 14).toFixed(1)}s`,
      opacity: 0.85 + (i % 2) * 0.1,
      variant,
      bold: true
    };
  }

  return {
    id: i + 1,
    left: `${left.toFixed(1)}%`,
    size: 6.5 + (i % 4) * 1,
    duration: `${8.2 + (i % 4) * 0.9}s`,
    delay: `-${((i * 1.4) % 10).toFixed(1)}s`,
    opacity: 0.92 + (i % 2) * 0.08,
    variant,
    bold: true,
    blur: i % 4 === 0 ? "0.4px" : undefined
  };
});

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export const HeroSlider = memo(
  ({
    onOpenInquiry,
    onSelectDestination,
    onOpenWishesPopup,
    compactTopPadding = false
  }: HeroSliderProps) => {
    const { language } = useLanguage();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [isInView, setIsInView] = useState(true);
    const [snowEnabled, setSnowEnabled] = useState(true);
    const [failedImages, setFailedImages] = useState<Record<string, number>>({});
    const sectionRef = useRef<HTMLElement>(null);
    const touchStartX = useRef<number | null>(null);
    const isFirstMount = useRef(true);

    useEffect(() => {
      isFirstMount.current = false;
      if (
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
      ) {
        setSnowEnabled(false);
      }
    }, []);

    useEffect(() => {
      const el = sectionRef.current;
      if (!el || typeof IntersectionObserver === "undefined") return;
      const observer = new IntersectionObserver(
        ([entry]) => setIsInView(entry.isIntersecting),
        { threshold: 0.1 }
      );
      observer.observe(el);
      return () => observer.disconnect();
    }, []);

    useEffect(() => {
      const preload = () => {
        BANNER_SLIDES.forEach((slide, idx) => {
          if (idx === currentIndex) return;
          const img = new Image();
          img.decoding = "async";
          img.src = slide.image;
        });
      };
      const idleWindow = window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
        cancelIdleCallback?: (id: number) => void;
      };
      if (idleWindow.requestIdleCallback) {
        const id = idleWindow.requestIdleCallback(preload, { timeout: 1200 });
        return () => idleWindow.cancelIdleCallback?.(id);
      }
      const timer = globalThis.setTimeout(preload, 500);
      return () => globalThis.clearTimeout(timer);
    }, [currentIndex]);

    const handleNext = useCallback(() => {
      setCurrentIndex((prev) => (prev + 1) % BANNER_SLIDES.length);
    }, []);

    const handlePrev = useCallback(() => {
      setCurrentIndex((prev) => (prev - 1 + BANNER_SLIDES.length) % BANNER_SLIDES.length);
    }, []);

    useEffect(() => {
      const onKeyDown = (e: KeyboardEvent) => {
        const tag = (document.activeElement?.tagName || "").toLowerCase();
        if (
          tag === "input" ||
          tag === "textarea" ||
          (document.activeElement as HTMLElement)?.isContentEditable
        ) {
          return;
        }
        if (e.key === "ArrowLeft") handlePrev();
        if (e.key === "ArrowRight") handleNext();
      };
      window.addEventListener("keydown", onKeyDown);
      return () => window.removeEventListener("keydown", onKeyDown);
    }, [handleNext, handlePrev]);

    useEffect(() => {
      if (isPaused || !isInView) return;
      const timer = window.setInterval(() => {
        if (document.hidden) return;
        setCurrentIndex((prev) => (prev + 1) % BANNER_SLIDES.length);
      }, SLIDE_DURATION_MS);
      return () => window.clearInterval(timer);
    }, [isPaused, isInView]);

    const langKey = (
      ["en", "hi", "gu", "mr", "bn"].includes(language) ? language : "en"
    ) as Language;
    const currentSlide = BANNER_SLIDES[currentIndex];
    const failCount = failedImages[currentSlide.id] || 0;
    const resolvedImage =
      failCount === 0 ? currentSlide.image : currentSlide.fallbackImage;

    const handleTouchStart = (e: React.TouchEvent) => {
      touchStartX.current = e.touches[0].clientX;
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
      if (touchStartX.current === null) return;
      const delta = e.changedTouches[0].clientX - touchStartX.current;
      if (Math.abs(delta) > 45) {
        if (delta < 0) handleNext();
        else handlePrev();
      }
      touchStartX.current = null;
    };

    return (
      <section
        id="hero"
        ref={sectionRef}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        aria-label="Featured 2027 Himalayan Journeys"
        className={`relative w-full ${
          compactTopPadding ? "pt-0" : "pt-[122px] sm:pt-[128px] lg:pt-[134px]"
        } bg-[#0B1219]`}
      >
        <div className="relative w-full h-[520px] sm:h-[600px] lg:h-[680px] max-h-[85vh] overflow-hidden bg-[#0B1219] select-none">
          {/* Background Photo Crossfade with Slow Ken Burns Motion */}
          <AnimatePresence mode="sync">
            <motion.div
              key={currentSlide.id}
              initial={
                isFirstMount.current ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.02 }
              }
              animate={{ opacity: 1, scale: 1.07 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 0.95, ease: EASE_OUT_EXPO },
                scale: { duration: SLIDE_DURATION_MS / 1000 + 1.2, ease: "linear" }
              }}
              className="absolute inset-0 will-change-transform"
            >
              {!resolvedImage || failCount >= 2 ? (
                <div className="w-full h-full bg-gradient-to-br from-[#0F1E2E] via-[#172B3F] to-[#0B1219] flex items-center justify-center">
                  <Mountain size={56} className="text-white/20" />
                </div>
              ) : (
                <img
                  src={resolvedImage}
                  alt={currentSlide.title[langKey] || currentSlide.title.en}
                  referrerPolicy="no-referrer"
                  loading={currentIndex === 0 ? "eager" : "lazy"}
                  // @ts-ignore
                  fetchPriority={currentIndex === 0 ? "high" : "low"}
                  decoding="async"
                  onError={() =>
                    setFailedImages((prev) => ({
                      ...prev,
                      [currentSlide.id]: (prev[currentSlide.id] || 0) + 1
                    }))
                  }
                  style={{ objectPosition: currentSlide.objectPosition || "center center" }}
                  className="w-full h-full object-cover"
                />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Subtle golden-hour atmospheric rim glow */}
          <div
            className="absolute inset-0 pointer-events-none z-[2]"
            style={{
              background:
                "radial-gradient(ellipse 60% 50% at 84% 18%, rgba(253, 224, 71, 0.16) 0%, rgba(245, 158, 11, 0.06) 42%, transparent 72%)"
            }}
          />

          {/* Contrast scrim (keeps upper sky and snow peaks crisp & bright) */}
          <div
            className="absolute inset-0 pointer-events-none z-[3]"
            style={{
              background:
                "linear-gradient(to top, rgba(6, 10, 16, 0.88) 0%, rgba(6, 10, 16, 0.42) 34%, rgba(6, 10, 16, 0.06) 66%, rgba(6, 10, 16, 0.24) 100%)"
            }}
          />
          <div
            className="hidden sm:block absolute inset-0 pointer-events-none z-[3]"
            style={{
              background:
                "linear-gradient(to right, rgba(6, 10, 16, 0.54) 0%, rgba(6, 10, 16, 0.14) 46%, transparent 74%)"
            }}
          />

          {/* Continuous depth-layered snowfall across all 4 hero slides */}
          {snowEnabled && (
            <div
              className="absolute inset-0 overflow-hidden pointer-events-none z-[4]"
              aria-hidden="true"
            >
              {HERO_SNOWFLAKES.map((flake) => (
                <span
                  key={flake.id}
                  className={`hero-snowflake hero-snowflake--${flake.variant}${
                    flake.bold ? " hero-snowflake--bold" : ""
                  }`}
                  style={{
                    left: flake.left,
                    width: `${flake.size}px`,
                    height: `${flake.size}px`,
                    opacity: flake.opacity,
                    filter: flake.blur ? `blur(${flake.blur})` : undefined,
                    animationDuration: flake.duration,
                    animationDelay: flake.delay
                  }}
                />
              ))}
            </div>
          )}

          {/* Quiet top-right utility controls */}
          <div className="absolute top-4 right-4 sm:top-6 sm:right-8 z-20 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSnowEnabled((prev) => !prev)}
              aria-label={snowEnabled ? "Turn off snowfall" : "Turn on snowfall"}
              title={snowEnabled ? "Snow off" : "Snow effect"}
              className={`w-10 h-10 rounded-full bg-black/30 hover:bg-black/50 backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300 ${
                snowEnabled ? "text-yellow-300 hover:text-white" : "text-white/55 hover:text-white"
              }`}
            >
              <Snowflake size={16} />
            </button>
            {onOpenWishesPopup && (
              <button
                type="button"
                onClick={onOpenWishesPopup}
                className="h-10 px-3.5 rounded-full bg-black/30 hover:bg-black/50 backdrop-blur-md text-white/95 hover:text-yellow-200 text-xs font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300"
              >
                <Gift size={14} className="text-yellow-300 shrink-0" />
                <span className="hidden sm:inline">
                  {language === "hi"
                    ? "शुभकामना कार्ड"
                    : language === "gu"
                    ? "શુભેચ્છા કાર્ડ"
                    : language === "mr"
                    ? "शुभेच्छा कार्ड"
                    : language === "bn"
                    ? "শুভেচ্ছা কার্ড"
                    : "Holiday Wishes"}
                </span>
              </button>
            )}
          </div>

          {/* Desktop floating edge arrows */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous slide"
            className="hidden lg:flex absolute left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/25 hover:bg-yellow-300 text-white hover:text-slate-950 backdrop-blur-md items-center justify-center transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next slide"
            className="hidden lg:flex absolute right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/25 hover:bg-yellow-300 text-white hover:text-slate-950 backdrop-blur-md items-center justify-center transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300"
          >
            <ChevronRight size={20} />
          </button>

          {/* Foreground Content */}
          <div className="relative z-10 h-full flex flex-col justify-end">
            <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-14 pb-6 sm:pb-8 lg:pb-10">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
                <div className="max-w-2xl">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${currentSlide.id}-${language}`}
                      initial={isFirstMount.current ? false : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                      className="space-y-3"
                    >
                      <p className="text-xs sm:text-sm font-medium tracking-wider text-white/90 tabular-nums drop-shadow-sm">
                        {currentSlide.kicker[langKey] || currentSlide.kicker.en}
                      </p>

                      <h1
                        className={`font-bold tracking-tight leading-[1.06] ${
                          langKey === "en"
                            ? "bg-gradient-to-b from-[#FEF08A] via-[#FDE047] to-[#F59E0B] bg-clip-text text-transparent"
                            : "text-yellow-300"
                        }`}
                        style={{
                          fontFamily:
                            langKey === "en"
                              ? "'Playfair Display', Georgia, serif"
                              : "inherit",
                          fontSize: "clamp(2.35rem, 5.2vw, 4.45rem)",
                          textWrap: "balance",
                          filter: "drop-shadow(0 4px 18px rgba(0, 0, 0, 0.72))"
                        }}
                      >
                        {currentSlide.title[langKey] || currentSlide.title.en}
                      </h1>

                      <p className="text-sm sm:text-base text-white/92 font-normal leading-relaxed max-w-lg drop-shadow-sm">
                        {currentSlide.subtitle[langKey] || currentSlide.subtitle.en}
                      </p>

                      <div className="flex flex-wrap items-center gap-5 pt-2.5">
                        <button
                          type="button"
                          onClick={() => onOpenInquiry(currentSlide.inquiryName)}
                          className="group min-h-[46px] px-6 py-2.5 rounded-lg bg-yellow-300 hover:bg-yellow-200 text-slate-950 text-sm font-semibold shadow-[0_8px_28px_rgba(253,224,71,0.28)] transition-all inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-200"
                        >
                          <span>{currentSlide.cta[langKey] || currentSlide.cta.en}</span>
                          <ArrowRight
                            size={15}
                            className="transition-transform duration-200 group-hover:translate-x-0.5"
                          />
                        </button>

                        {onSelectDestination && (
                          <button
                            type="button"
                            onClick={() => onSelectDestination(currentSlide.destinationSlug)}
                            className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-white/95 hover:text-yellow-300 underline decoration-white/35 hover:decoration-yellow-300 underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300"
                          >
                            <span>
                              {currentSlide.viewLabel[langKey] || currentSlide.viewLabel.en}
                            </span>
                          </button>
                        )}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Mobile compact counter + arrows */}
                <div className="flex md:hidden items-center justify-between gap-3 pt-1">
                  <span className="text-xs font-medium text-white/85 tabular-nums tracking-wider select-none">
                    {String(currentIndex + 1).padStart(2, "0")}
                    <span className="text-white/40 mx-1">/</span>
                    <span className="text-white/60">
                      {String(BANNER_SLIDES.length).padStart(2, "0")}
                    </span>
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous slide"
                      className="w-10 h-10 rounded-full bg-white/15 hover:bg-yellow-300 text-white hover:text-slate-950 backdrop-blur-sm flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next slide"
                      className="w-10 h-10 rounded-full bg-white/15 hover:bg-yellow-300 text-white hover:text-slate-950 backdrop-blur-sm flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Desktop 4-destination switcher strip */}
            <div className="hidden md:block border-t border-white/15 bg-black/30 backdrop-blur-md">
              <div className="max-w-7xl mx-auto px-8 lg:px-14 grid grid-cols-4">
                {BANNER_SLIDES.map((slide, idx) => {
                  const isActive = idx === currentIndex;
                  const isPast = idx < currentIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      aria-label={`View ${slide.title.en}`}
                      aria-current={isActive ? "true" : "false"}
                      className={`relative py-4 px-4 text-left transition-colors cursor-pointer group focus-visible:outline-none focus-visible:bg-white/10 ${
                        idx > 0 ? "border-l border-white/10" : ""
                      } ${isActive ? "bg-white/8" : "hover:bg-white/5"}`}
                    >
                      <span className="absolute top-0 inset-x-0 h-[2px] bg-transparent overflow-hidden">
                        {isPast && <span className="block w-full h-full bg-yellow-300/45" />}
                        {isActive && (
                          <motion.span
                            key={`tab-bar-${currentIndex}-${isPaused}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: isPaused ? 0 : 1 }}
                            transition={{
                              duration: isPaused ? 0 : SLIDE_DURATION_MS / 1000,
                              ease: "linear"
                            }}
                            style={{ transformOrigin: "left" }}
                            className="block w-full h-full bg-yellow-300"
                          />
                        )}
                      </span>

                      <div className="flex items-baseline justify-between gap-2 min-w-0">
                        <div className="flex items-baseline gap-2.5 min-w-0">
                          <span
                            className={`text-[11px] font-medium tabular-nums shrink-0 transition-colors ${
                              isActive ? "text-yellow-300" : "text-white/45 group-hover:text-white/70"
                            }`}
                          >
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span
                            className={`text-sm font-semibold truncate transition-colors ${
                              isActive ? "text-yellow-300" : "text-white/80 group-hover:text-white"
                            }`}
                          >
                            {slide.shortTitle[langKey] || slide.shortTitle.en}
                          </span>
                        </div>
                        <span
                          className={`text-xs tabular-nums whitespace-nowrap shrink-0 transition-colors ${
                            isActive ? "text-white/90" : "text-white/45 group-hover:text-white/70"
                          }`}
                        >
                          {slide.priceLabel[langKey] || slide.priceLabel.en}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mobile bottom progress hairline */}
            <div className="flex md:hidden gap-1 w-full">
              {BANNER_SLIDES.map((slide, idx) => {
                const isActive = idx === currentIndex;
                const isPast = idx < currentIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Go to slide ${idx + 1}: ${slide.title.en}`}
                    aria-current={isActive ? "true" : "false"}
                    className="relative flex-1 h-[3px] bg-white/25 overflow-hidden cursor-pointer"
                  >
                    {isPast && <span className="absolute inset-0 bg-yellow-300/80" />}
                    {isActive && (
                      <motion.span
                        key={`mob-bar-${currentIndex}-${isPaused}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: isPaused ? 0 : 1 }}
                        transition={{
                          duration: isPaused ? 0 : SLIDE_DURATION_MS / 1000,
                          ease: "linear"
                        }}
                        style={{ transformOrigin: "left" }}
                        className="absolute inset-0 bg-yellow-300"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    );
  }
);

HeroSlider.displayName = "HeroSlider";
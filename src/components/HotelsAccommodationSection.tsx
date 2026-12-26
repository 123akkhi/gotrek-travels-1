import React, { useState, useRef, useEffect, useMemo, useCallback, memo } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Search,
  Info,
  Pause,
  Play,
  LayoutGrid,
  Images,
  SlidersHorizontal,
  Maximize2,
  X,
  ExternalLink,
  Camera
} from "lucide-react";
import { ADI_KAILASH_HOTELS, AccommodationStay } from "../data/hotelsData";
import { PageBreadcrumbs } from "./PageBreadcrumbs";
import { FloatingOmBackground } from "./OmLightMotif";
import { BlurUpImage } from "./BlurUpImage";

interface HotelsPageProps {
  onBack: () => void;
  onOpenInquiry?: (stayName?: string) => void;
}

interface GalleryPhoto {
  src: string;
  caption: string;
}

interface LightboxPhoto {
  src: string;
  caption: string;
  stay: AccommodationStay;
}

function getStayGallery(stay: AccommodationStay): GalleryPhoto[] {
  const maybeGallery = (stay as AccommodationStay & { gallery?: GalleryPhoto[] }).gallery;
  if (maybeGallery && maybeGallery.length > 0) return maybeGallery;
  return [{ src: stay.image, caption: `${stay.name} — ${stay.location}` }];
}

function getLocationBucket(location: string): string {
  const lower = location.toLowerCase();
  if (lower.includes("dharchula")) return "Dharchula";
  if (lower.includes("gunji")) return "Gunji";
  if (lower.includes("nabi")) return "Nabi";
  if (lower.includes("jolingkong")) return "Jolingkong";
  if (lower.includes("kuti")) return "Kuti";
  if (lower.includes("pithoragarh")) return "Pithoragarh";
  if (lower.includes("garbyang")) return "Garbyang";
  if (lower.includes("budhi")) return "Budhi";
  if (lower.includes("kalapani")) return "Kalapani";
  return location;
}

export const HotelsPage: React.FC<HotelsPageProps> = memo(({ onBack, onOpenInquiry }) => {
  const [activeFilter, setActiveFilter] = useState<"all" | "premium" | "standard">("all");
  const [activeLocation, setActiveLocation] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "wall" | "slider">("grid");

  // Stay dossier modal
  const [selectedStay, setSelectedStay] = useState<AccommodationStay | null>(null);
  const [dossierPhotoIndex, setDossierPhotoIndex] = useState(0);

  // Fullscreen photo lightbox
  const [lightboxPhotos, setLightboxPhotos] = useState<LightboxPhoto[] | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Slider state
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const sliderRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const hasDraggedRef = useRef(false);

  const locationOptions = useMemo(() => {
    const seen = new Set<string>();
    ADI_KAILASH_HOTELS.forEach((h) => seen.add(getLocationBucket(h.location)));
    return ["All", ...Array.from(seen)];
  }, []);

  const filteredHotels = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ADI_KAILASH_HOTELS.filter((hotel) => {
      const matchesTier = activeFilter === "all" ? true : hotel.tier === activeFilter;
      const matchesLoc =
        activeLocation === "All" ? true : getLocationBucket(hotel.location) === activeLocation;
      const matchesSearch =
        q === "" ||
        hotel.name.toLowerCase().includes(q) ||
        hotel.location.toLowerCase().includes(q) ||
        hotel.description.toLowerCase().includes(q) ||
        hotel.roomType.toLowerCase().includes(q);
      return matchesTier && matchesLoc && matchesSearch;
    });
  }, [activeFilter, activeLocation, searchQuery]);

  const totalStays = ADI_KAILASH_HOTELS.length;
  const premiumCount = useMemo(
    () => ADI_KAILASH_HOTELS.filter((h) => h.tier === "premium").length,
    []
  );
  const standardCount = useMemo(
    () => ADI_KAILASH_HOTELS.filter((h) => h.tier === "standard").length,
    []
  );

  const totalPhotoCount = useMemo(() => {
    const unique = new Set<string>();
    ADI_KAILASH_HOTELS.forEach((h) => {
      unique.add(h.image);
      getStayGallery(h).forEach((g) => unique.add(g.src));
    });
    return unique.size;
  }, []);

  const allGalleryPhotos: LightboxPhoto[] = useMemo(() => {
    return filteredHotels.map((stay) => ({
      src: stay.image,
      caption: getStayGallery(stay)[0]?.caption || stay.name,
      stay
    }));
  }, [filteredHotels]);

  const featuredStay = ADI_KAILASH_HOTELS[0];

  const openStayLightbox = useCallback((stay: AccommodationStay, startIdx = 0) => {
    const photos = getStayGallery(stay).map((item) => ({
      src: item.src,
      caption: item.caption,
      stay
    }));
    setLightboxPhotos(photos);
    setLightboxIndex(Math.min(Math.max(startIdx, 0), photos.length - 1));
  }, []);

  const openAllStaysSlideshow = useCallback(
    (startStayId?: string) => {
      const list =
        allGalleryPhotos.length > 0
          ? allGalleryPhotos
          : ADI_KAILASH_HOTELS.map((stay) => ({
              src: stay.image,
              caption: getStayGallery(stay)[0]?.caption || stay.name,
              stay
            }));
      const foundIdx = startStayId ? list.findIndex((p) => p.stay.id === startStayId) : 0;
      setLightboxPhotos(list);
      setLightboxIndex(foundIdx >= 0 ? foundIdx : 0);
    },
    [allGalleryPhotos]
  );

  const openStayDossier = useCallback((stay: AccommodationStay) => {
    setDossierPhotoIndex(0);
    setSelectedStay(stay);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxPhotos(null);
  }, []);

  const stepLightbox = useCallback(
    (delta: number) => {
      if (!lightboxPhotos || lightboxPhotos.length === 0) return;
      setLightboxIndex((prev) => (prev + delta + lightboxPhotos.length) % lightboxPhotos.length);
    },
    [lightboxPhotos]
  );

  // Slider scroll checks
  const checkScroll = useCallback(() => {
    const el = sliderRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 15);
    const hasMoreRight = el.scrollWidth - el.clientWidth > 10;
    setCanScrollRight(hasMoreRight ? el.scrollLeft < el.scrollWidth - el.clientWidth - 15 : false);

    const firstCard = el.firstElementChild as HTMLElement | null;
    const gap = window.innerWidth >= 640 ? 24 : 16;
    const cardWidth = firstCard ? firstCard.clientWidth + gap : 360;
    const currentIdx = Math.round(el.scrollLeft / cardWidth);
    setActiveSlide(Math.min(Math.max(currentIdx, 0), Math.max(filteredHotels.length - 1, 0)));
  }, [filteredHotels.length]);

  useEffect(() => {
    const el = sliderRef.current;
    if (!el || viewMode !== "slider") return;
    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll, viewMode]);

  useEffect(() => {
    if (sliderRef.current && viewMode === "slider") {
      sliderRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  }, [activeFilter, activeLocation, viewMode]);

  useEffect(() => {
    if (isPaused || viewMode !== "slider" || filteredHotels.length <= 1) return;
    const interval = setInterval(() => {
      const el = sliderRef.current;
      if (!el) return;
      const firstCard = el.firstElementChild as HTMLElement | null;
      const gap = window.innerWidth >= 640 ? 24 : 16;
      const cardWidth = firstCard ? firstCard.clientWidth + gap : 360;
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 30) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: cardWidth, behavior: "smooth" });
      }
    }, 4500);
    return () => clearInterval(interval);
  }, [isPaused, viewMode, filteredHotels.length]);

  const handleScrollNav = (direction: "left" | "right") => {
    const el = sliderRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const gap = window.innerWidth >= 640 ? 24 : 16;
    const cardWidth = firstCard ? firstCard.clientWidth + gap : 360;
    el.scrollBy({ left: direction === "left" ? -cardWidth : cardWidth, behavior: "smooth" });
  };

  const scrollToSlide = (index: number) => {
    const el = sliderRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const gap = window.innerWidth >= 640 ? 24 : 16;
    const cardWidth = firstCard ? firstCard.clientWidth + gap : 360;
    el.scrollTo({ left: index * cardWidth, behavior: "smooth" });
  };

  // Keyboard navigation for lightbox & dossier modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxPhotos) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowRight") stepLightbox(1);
        if (e.key === "ArrowLeft") stepLightbox(-1);
        return;
      }
      if (e.key === "Escape" && selectedStay) {
        setSelectedStay(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxPhotos, selectedStay, closeLightbox, stepLightbox]);

  // Lock body scroll when overlay is open
  useEffect(() => {
    if (selectedStay || lightboxPhotos) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedStay, lightboxPhotos]);

  const activeLightboxPhoto = lightboxPhotos ? lightboxPhotos[lightboxIndex] : null;
  const dossierGallery = selectedStay ? getStayGallery(selectedStay) : [];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="min-h-screen bg-[#FDFBF7] text-[#1B2A4A] pt-[104px] sm:pt-[116px] lg:pt-[124px] pb-24 relative overflow-hidden"
    >
      <PageBreadcrumbs
        items={[
          { label: "Home", onClick: onBack },
          { label: `Yatra Stays (${totalStays} Verified)`, active: true }
        ]}
        onBack={onBack}
        backLabel="Home"
        badge={`${totalStays} Verified Stays`}
        badgeType="gold"
      />

      <FloatingOmBackground density="sparse" className="opacity-35 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-10 relative z-10">
        {/* 1. Split Editorial Hero + Showcase Photo */}
        <section className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between gap-6 py-1">
              <div className="space-y-4">
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5A5A40] hover:text-[#1B2A4A] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ArrowLeft size={14} />
                  <span>Back to Home</span>
                </button>

                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B45309]">
                  Vyas & Kumaon Corridor · 2027 Season
                </p>

                <h1 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight leading-[1.1] text-[#1B2A4A]">
                  Verified Himalayan Stays & Photo Gallery
                </h1>

                <p className="text-sm sm:text-base text-[#5A5A40] leading-relaxed max-w-xl">
                  Browse real rooms, alpine wooden cottages, riverside retreats, and village homestays across Pithoragarh, Dharchula, Budhi, Garbyang, Gunji, Nabi, Kuti, Kalapani, and Jolingkong (Adi Kailash). Tap any photo to open it fullscreen.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => openAllStaysSlideshow()}
                  className="px-5 py-3 rounded-lg bg-[#1B2A4A] hover:bg-[#111C33] text-white text-xs sm:text-sm font-semibold transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Maximize2 size={15} />
                  <span>Open Fullscreen Slideshow</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById("stays-gallery");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="px-5 py-3 rounded-lg border border-[#D9CFC0] bg-white hover:border-[#B45309] text-[#1B2A4A] text-xs sm:text-sm font-semibold transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Images size={15} className="text-[#B45309]" />
                  <span>Browse All Photos</span>
                </button>
              </div>
            </div>

            {featuredStay && (
              <div className="lg:col-span-6">
                <button
                  type="button"
                  onClick={() => openStayLightbox(featuredStay, 0)}
                  className="group relative w-full h-full min-h-[280px] sm:min-h-[360px] rounded-2xl overflow-hidden bg-[#1B2A4A] block text-left cursor-pointer"
                  aria-label={`Open ${featuredStay.name} fullscreen gallery`}
                >
                  <BlurUpImage
                    src={featuredStay.image}
                    alt={`${featuredStay.name} in ${featuredStay.location}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1526]/85 via-[#0D1526]/15 to-transparent pointer-events-none" />
                  <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                    <div className="text-white min-w-0">
                      <p className="text-xs font-medium text-[#F5C563]">
                        Featured Stay · {featuredStay.location} · {featuredStay.altitude}
                      </p>
                      <p className="font-serif font-bold text-lg sm:text-xl leading-snug truncate">
                        {featuredStay.name}
                      </p>
                    </div>
                    <span className="shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-black/45 backdrop-blur-xs px-3 py-2 rounded-lg group-hover:bg-[#B45309] transition-colors whitespace-nowrap">
                      <Maximize2 size={13} />
                      <span>View Photos</span>
                    </span>
                  </div>
                </button>
              </div>
            )}
          </div>

          {/* 4-Column Hairline Stats Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#E6E2D3] border border-[#E6E2D3] rounded-2xl overflow-hidden">
            <div className="bg-white p-5">
              <div className="text-2xl sm:text-3xl font-serif font-bold text-[#1B2A4A] tabular-nums">
                {totalStays}
              </div>
              <div className="text-xs text-[#5A5A40] mt-0.5">Verified Route Stays</div>
            </div>
            <div className="bg-white p-5">
              <div className="text-2xl sm:text-3xl font-serif font-bold text-[#B45309] tabular-nums">
                {premiumCount}
              </div>
              <div className="text-xs text-[#5A5A40] mt-0.5">Premium Deluxe Properties</div>
            </div>
            <div className="bg-white p-5">
              <div className="text-2xl sm:text-3xl font-serif font-bold text-[#1B2A4A] tabular-nums">
                {standardCount}
              </div>
              <div className="text-xs text-[#5A5A40] mt-0.5">Standard Homestays & TRH</div>
            </div>
            <div className="bg-white p-5">
              <div className="text-2xl sm:text-3xl font-serif font-bold text-[#1B2A4A] tabular-nums">
                {totalPhotoCount}+
              </div>
              <div className="text-xs text-[#5A5A40] mt-0.5">Room, Stay & Dining Photos</div>
            </div>
          </div>
        </section>

        {/* 2. Gallery Toolbar */}
        <section id="stays-gallery" className="scroll-mt-28 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#E6E2D3]">
            {/* Tier Tabs */}
            <div className="flex items-center gap-1 p-1 bg-[#F1EDE3] rounded-lg overflow-x-auto no-scrollbar shrink-0">
              <button
                type="button"
                onClick={() => setActiveFilter("all")}
                className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeFilter === "all"
                    ? "bg-[#1B2A4A] text-white"
                    : "text-[#1B2A4A] hover:bg-white/60"
                }`}
              >
                All Stays ({totalStays})
              </button>
              <button
                type="button"
                onClick={() => setActiveFilter("premium")}
                className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeFilter === "premium"
                    ? "bg-[#B45309] text-white"
                    : "text-[#1B2A4A] hover:bg-white/60"
                }`}
              >
                Premium Deluxe ({premiumCount})
              </button>
              <button
                type="button"
                onClick={() => setActiveFilter("standard")}
                className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeFilter === "standard"
                    ? "bg-[#1B2A4A] text-white"
                    : "text-[#1B2A4A] hover:bg-white/60"
                }`}
              >
                Standard Stays ({standardCount})
              </button>
            </div>

            {/* Search + View Switcher + Slider Controls */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5">
              <div className="relative flex-1 sm:w-56">
                <Search
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#5A5A40] pointer-events-none"
                />
                <input
                  type="text"
                  placeholder="Search stay or village..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm rounded-lg bg-white border border-[#E6E2D3] text-[#1B2A4A] placeholder:text-[#8A8577] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706]/35 focus:border-[#D97706]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5A5A40] hover:text-[#1B2A4A] cursor-pointer"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-1 p-1 bg-[#F1EDE3] rounded-lg shrink-0">
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    viewMode === "grid"
                      ? "bg-white text-[#1B2A4A] shadow-2xs"
                      : "text-[#5A5A40] hover:text-[#1B2A4A]"
                  }`}
                >
                  <LayoutGrid size={14} />
                  <span>Details Grid</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("wall")}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    viewMode === "wall"
                      ? "bg-white text-[#1B2A4A] shadow-2xs"
                      : "text-[#5A5A40] hover:text-[#1B2A4A]"
                  }`}
                >
                  <Images size={14} />
                  <span>Photo Wall</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("slider")}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    viewMode === "slider"
                      ? "bg-white text-[#1B2A4A] shadow-2xs"
                      : "text-[#5A5A40] hover:text-[#1B2A4A]"
                  }`}
                >
                  <SlidersHorizontal size={14} />
                  <span className="hidden sm:inline">Sliding</span>
                </button>
              </div>

              {viewMode === "slider" && (
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsPaused(!isPaused)}
                    className="w-8 h-8 rounded-full border border-[#E6E2D3] bg-white hover:bg-[#F1EDE3] text-[#1B2A4A] flex items-center justify-center transition-colors cursor-pointer"
                    aria-label={isPaused ? "Play" : "Pause"}
                  >
                    {isPaused ? <Play size={13} className="text-emerald-700 ml-0.5" /> : <Pause size={13} />}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleScrollNav("left")}
                    disabled={!canScrollLeft}
                    className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
                      canScrollLeft
                        ? "border-[#D9CFC0] bg-white text-[#1B2A4A] hover:bg-[#1B2A4A] hover:text-white"
                        : "border-[#E6E2D3] bg-[#F5F2ED] text-slate-400 cursor-not-allowed opacity-50"
                    }`}
                    aria-label="Previous Hotel"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleScrollNav("right")}
                    disabled={!canScrollRight}
                    className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
                      canScrollRight
                        ? "border-[#D9CFC0] bg-white text-[#1B2A4A] hover:bg-[#1B2A4A] hover:text-white"
                        : "border-[#E6E2D3] bg-[#F5F2ED] text-slate-400 cursor-not-allowed opacity-50"
                    }`}
                    aria-label="Next Hotel"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Location Quick-Filter Row */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {locationOptions.map((loc) => {
              const isSelected = activeLocation === loc;
              return (
                <button
                  key={loc}
                  type="button"
                  onClick={() => setActiveLocation(loc)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                    isSelected
                      ? "border-[#1B2A4A] bg-[#1B2A4A] text-white"
                      : "border-[#E6E2D3] bg-white text-[#5A5A40] hover:border-[#B45309] hover:text-[#1B2A4A]"
                  }`}
                >
                  {loc}
                </button>
              );
            })}
          </div>

          {/* Result Count Line */}
          <div className="flex items-center justify-between gap-2 text-xs text-[#5A5A40]">
            <p className="tabular-nums">
              Showing <strong className="text-[#1B2A4A]">{filteredHotels.length}</strong>{" "}
              {filteredHotels.length === 1 ? "stay" : "stays"}
              {activeLocation !== "All" ? ` in ${activeLocation}` : ""}. Click any photo to view fullscreen.
            </p>
            {(activeFilter !== "all" || activeLocation !== "All" || searchQuery !== "") && (
              <button
                type="button"
                onClick={() => {
                  setActiveFilter("all");
                  setActiveLocation("All");
                  setSearchQuery("");
                }}
                className="font-semibold text-[#B45309] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>

          {/* 3. Gallery Views */}
          {filteredHotels.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-[#E6E2D3] space-y-3">
              <Info size={28} className="mx-auto text-[#B45309]" />
              <h3 className="font-serif font-bold text-[#1B2A4A] text-lg">No stays match your filter</h3>
              <p className="text-sm text-[#5A5A40]">
                Try choosing another location or clearing your search query.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveFilter("all");
                  setActiveLocation("All");
                  setSearchQuery("");
                }}
                className="px-4 py-2 rounded-lg bg-[#1B2A4A] text-white text-xs font-semibold cursor-pointer"
              >
                Show All {totalStays} Stays
              </button>
            </div>
          ) : viewMode === "wall" ? (
            /* Pure Photo Wall View */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredHotels.map((hotel, idx) => {
                const photos = getStayGallery(hotel);
                const isLead = idx === 0 && filteredHotels.length >= 4;
                return (
                  <button
                    key={hotel.id}
                    type="button"
                    onClick={() => openStayLightbox(hotel, 0)}
                    className={`group relative rounded-2xl overflow-hidden bg-[#1B2A4A] text-left cursor-pointer block ${
                      isLead ? "sm:col-span-2 aspect-[16/10]" : "aspect-[4/3]"
                    }`}
                  >
                    <BlurUpImage
                      src={hotel.image}
                      alt={`${hotel.name} in ${hotel.location}`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D1526]/90 via-[#0D1526]/15 to-transparent pointer-events-none" />
                    <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 flex items-end justify-between gap-3 text-white">
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium text-[#F5C563] truncate">
                          {hotel.location} · {hotel.altitude} · {photos.length}{" "}
                          {photos.length === 1 ? "photo" : "photos"}
                        </p>
                        <h3 className="font-serif font-bold text-base sm:text-lg leading-tight truncate mt-0.5">
                          {hotel.name}
                        </h3>
                      </div>
                      <span className="shrink-0 w-9 h-9 rounded-full bg-black/45 text-white flex items-center justify-center group-hover:bg-[#B45309] transition-colors">
                        <Maximize2 size={15} />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : viewMode === "slider" ? (
            /* Horizontal Sliding View */
            <div className="space-y-4">
              <div
                ref={sliderRef}
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onTouchStart={() => setIsPaused(true)}
                onTouchEnd={() => setIsPaused(false)}
                onMouseDown={(e) => {
                  isDraggingRef.current = true;
                  hasDraggedRef.current = false;
                  startXRef.current = e.pageX - (sliderRef.current?.offsetLeft || 0);
                  scrollLeftRef.current = sliderRef.current?.scrollLeft || 0;
                }}
                onMouseMove={(e) => {
                  if (!isDraggingRef.current || !sliderRef.current) return;
                  const x = e.pageX - (sliderRef.current.offsetLeft || 0);
                  const walk = (x - startXRef.current) * 1.3;
                  if (Math.abs(walk) > 5) hasDraggedRef.current = true;
                  sliderRef.current.scrollLeft = scrollLeftRef.current - walk;
                }}
                onMouseUp={() => {
                  isDraggingRef.current = false;
                }}
                className="flex gap-4 sm:gap-6 overflow-x-auto no-scrollbar scroll-smooth py-2 px-1 cursor-grab active:cursor-grabbing select-none"
              >
                {filteredHotels.map((hotel) => {
                  const photos = getStayGallery(hotel);
                  return (
                    <article
                      key={hotel.id}
                      onClick={() => {
                        if (!hasDraggedRef.current) openStayDossier(hotel);
                      }}
                      className="w-[290px] sm:w-[340px] md:w-[380px] shrink-0 bg-white rounded-2xl border border-[#E6E2D3] hover:border-[#D97706] overflow-hidden flex flex-col group cursor-pointer transition-colors"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1B2A4A]">
                        <BlurUpImage
                          src={hotel.image}
                          alt={hotel.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1526]/75 via-transparent to-transparent pointer-events-none" />
                        <div className="absolute bottom-3 inset-x-3 flex items-center justify-between text-xs text-white font-medium">
                          <span className="inline-flex items-center gap-1.5">
                            <Camera size={13} className="text-[#F5C563]" />
                            <span className="tabular-nums">{photos.length} photos</span>
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              openStayLightbox(hotel, 0);
                            }}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold bg-black/50 hover:bg-[#B45309] px-2.5 py-1 rounded-md transition-colors cursor-pointer"
                          >
                            <Maximize2 size={11} />
                            <span>Expand</span>
                          </button>
                        </div>
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#5A5A40]">
                            <span className={hotel.tier === "premium" ? "font-semibold text-[#B45309]" : "font-semibold text-[#1B2A4A]"}>
                              {hotel.tier === "premium" ? "Premium Deluxe" : "Standard Stay"}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{hotel.location}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{hotel.altitude}</span>
                          </div>
                          <h3 className="font-serif font-bold text-lg text-[#1B2A4A] leading-snug line-clamp-1">
                            {hotel.name}
                          </h3>
                          <p className="text-xs text-[#5A5A40] leading-relaxed line-clamp-2">
                            {hotel.description}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-[#EAE5D8] flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              openStayDossier(hotel);
                            }}
                            className="text-xs font-semibold text-[#1B2A4A] hover:text-[#B45309] inline-flex items-center gap-1 cursor-pointer"
                          >
                            <span>Stay Details</span>
                            <ChevronRight size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              if (onOpenInquiry) onOpenInquiry(`${hotel.name} (${hotel.location})`);
                            }}
                            className="px-4 py-2 rounded-lg bg-[#1B2A4A] hover:bg-[#B45309] text-white text-xs font-semibold transition-colors cursor-pointer"
                          >
                            Inquire Stay
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {filteredHotels.length > 1 && (
                <div className="flex items-center justify-center gap-1.5 pt-2">
                  {filteredHotels.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => scrollToSlide(idx)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        activeSlide === idx ? "w-8 bg-[#B45309]" : "w-2 bg-[#D9CFC0] hover:bg-[#B45309]/60"
                      }`}
                      aria-label={`Jump to stay ${idx + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>
          ) : (
            /* Photo-First Details Grid (Default) */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredHotels.map((hotel) => {
                const photos = getStayGallery(hotel);
                return (
                  <article
                    key={hotel.id}
                    className="group bg-white rounded-2xl border border-[#E6E2D3] hover:border-[#D97706] overflow-hidden flex flex-col transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => openStayLightbox(hotel, 0)}
                      className="relative aspect-[4/3] w-full overflow-hidden bg-[#1B2A4A] block cursor-pointer text-left"
                      aria-label={`View ${photos.length} photos of ${hotel.name}`}
                    >
                      <BlurUpImage
                        src={hotel.image}
                        alt={`${hotel.name} in ${hotel.location}`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0D1526]/70 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute bottom-3 inset-x-3 flex items-center justify-between text-xs text-white font-medium">
                        <span className="inline-flex items-center gap-1.5">
                          <Camera size={13} className="text-[#F5C563]" />
                          <span className="tabular-nums">
                            {photos.length} {photos.length === 1 ? "photo" : "photos"}
                          </span>
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-black/50 px-2.5 py-1 rounded-md group-hover:bg-[#B45309] transition-colors">
                          <Maximize2 size={11} />
                          <span>Expand</span>
                        </span>
                      </div>
                    </button>

                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#5A5A40]">
                          <span
                            className={`font-semibold ${
                              hotel.tier === "premium" ? "text-[#B45309]" : "text-[#1B2A4A]"
                            }`}
                          >
                            {hotel.tier === "premium" ? "Premium Deluxe" : "Standard Stay"}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{hotel.location}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{hotel.altitude}</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => openStayDossier(hotel)}
                          className="text-left block w-full cursor-pointer"
                        >
                          <h3 className="font-serif font-bold text-lg text-[#1B2A4A] group-hover:text-[#B45309] transition-colors leading-snug">
                            {hotel.name}
                          </h3>
                        </button>

                        <p className="text-xs sm:text-[13px] text-[#5A5A40] leading-relaxed line-clamp-2">
                          {hotel.description}
                        </p>

                        {photos.length > 1 && (
                          <div className="flex items-center gap-1.5 pt-1">
                            {photos.slice(0, 4).map((p, pIdx) => (
                              <button
                                key={pIdx}
                                type="button"
                                onClick={() => openStayLightbox(hotel, pIdx)}
                                className="w-11 h-9 rounded-md overflow-hidden bg-[#1B2A4A] shrink-0 ring-1 ring-[#E6E2D3] hover:ring-[#D97706] transition-all cursor-pointer"
                                title={p.caption}
                                aria-label={`Open photo ${pIdx + 1}: ${p.caption}`}
                              >
                                <img
                                  src={p.src}
                                  alt={p.caption}
                                  loading="lazy"
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover"
                                />
                              </button>
                            ))}
                            <button
                              type="button"
                              onClick={() => openStayLightbox(hotel, 0)}
                              className="text-[11px] font-semibold text-[#B45309] hover:underline pl-1 whitespace-nowrap cursor-pointer"
                            >
                              All photos
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="space-y-3 pt-3 border-t border-[#EAE5D8]">
                        <p className="text-[11px] text-[#5A5A40] truncate">
                          {hotel.amenities.slice(0, 3).join(" · ")}
                        </p>

                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => openStayDossier(hotel)}
                            className="text-xs font-semibold text-[#1B2A4A] hover:text-[#B45309] inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <span>Stay Details</span>
                            <ChevronRight size={14} />
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              if (onOpenInquiry) onOpenInquiry(`${hotel.name} (${hotel.location})`);
                            }}
                            className="px-4 py-2 rounded-lg bg-[#1B2A4A] hover:bg-[#B45309] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                          >
                            Inquire Stay
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* 4. FULLSCREEN PHOTO LIGHTBOX */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {activeLightboxPhoto && lightboxPhotos && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="fixed inset-0 z-[100000] bg-[#0B1120]/96 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6"
                onClick={closeLightbox}
              >
                <div
                  className="flex items-center justify-between gap-4 text-white max-w-6xl w-full mx-auto shrink-0"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="min-w-0">
                    <p className="text-xs text-[#F5C563] font-medium truncate">
                      {activeLightboxPhoto.stay.location} · {activeLightboxPhoto.stay.altitude}
                    </p>
                    <h3 className="font-serif font-bold text-base sm:text-xl truncate">
                      {activeLightboxPhoto.stay.name}
                    </h3>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs text-white/75 tabular-nums hidden sm:inline">
                      {lightboxIndex + 1} / {lightboxPhotos.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const target = activeLightboxPhoto.stay;
                        closeLightbox();
                        openStayDossier(target);
                      }}
                      className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer hidden sm:inline-flex items-center"
                    >
                      Stay Details
                    </button>
                    <button
                      type="button"
                      onClick={closeLightbox}
                      aria-label="Close photo viewer"
                      className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <X size={20} />
                    </button>
                  </div>
                </div>

                <div
                  className="relative flex-1 min-h-0 flex items-center justify-center my-4 max-w-6xl w-full mx-auto"
                  onClick={(e) => e.stopPropagation()}
                >
                  {lightboxPhotos.length > 1 && (
                    <button
                      type="button"
                      onClick={() => stepLightbox(-1)}
                      aria-label="Previous photo"
                      className="absolute left-1 sm:left-3 z-10 w-11 h-11 rounded-full bg-black/60 hover:bg-[#B45309] text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft size={22} />
                    </button>
                  )}

                  <AnimatePresence mode="wait">
                    <motion.img
                      key={`${lightboxIndex}-${activeLightboxPhoto.src}`}
                      src={activeLightboxPhoto.src}
                      alt={activeLightboxPhoto.caption}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.18 }}
                      referrerPolicy="no-referrer"
                      className="max-h-[64vh] sm:max-h-[68vh] w-auto max-w-full object-contain rounded-xl shadow-2xl"
                    />
                  </AnimatePresence>

                  {lightboxPhotos.length > 1 && (
                    <button
                      type="button"
                      onClick={() => stepLightbox(1)}
                      aria-label="Next photo"
                      className="absolute right-1 sm:right-3 z-10 w-11 h-11 rounded-full bg-black/60 hover:bg-[#B45309] text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight size={22} />
                    </button>
                  )}
                </div>

                <div
                  className="max-w-6xl w-full mx-auto space-y-3 shrink-0"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-center sm:text-left">
                    <p className="text-xs sm:text-sm text-white/90">
                      {activeLightboxPhoto.caption}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        const stayName = `${activeLightboxPhoto.stay.name} (${activeLightboxPhoto.stay.location})`;
                        closeLightbox();
                        if (onOpenInquiry) onOpenInquiry(stayName);
                      }}
                      className="self-center sm:self-auto px-4 py-2 rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Inquire This Stay
                    </button>
                  </div>

                  {lightboxPhotos.length > 1 && (
                    <div className="flex items-center justify-center gap-2 overflow-x-auto no-scrollbar pb-1">
                      {lightboxPhotos.map((item, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setLightboxIndex(idx)}
                          className={`w-16 h-12 rounded-md overflow-hidden shrink-0 transition-all cursor-pointer ${
                            idx === lightboxIndex
                              ? "ring-2 ring-[#F5C563] opacity-100"
                              : "opacity-45 hover:opacity-85"
                          }`}
                          aria-label={`View photo ${idx + 1}`}
                        >
                          <img
                            src={item.src}
                            alt={item.caption}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}

      {/* 5. STAY DOSSIER MODAL */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedStay && (
              <div
                className="fixed inset-0 z-[99999] flex flex-col justify-end md:justify-center md:items-center bg-[#0B1120]/85 backdrop-blur-sm overflow-hidden p-0 md:p-6"
                onClick={() => setSelectedStay(null)}
              >
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 24 }}
                  transition={{ duration: 0.2 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full md:max-w-4xl bg-white rounded-t-3xl md:rounded-2xl shadow-2xl flex flex-col md:flex-row overflow-hidden max-h-[92vh] md:max-h-[86vh]"
                >
                  <div className="md:w-5/12 bg-[#0D1526] shrink-0 flex flex-col">
                    <div className="relative h-56 sm:h-64 md:flex-1 md:min-h-[300px] overflow-hidden">
                      <img
                        src={dossierGallery[dossierPhotoIndex]?.src || selectedStay.image}
                        alt={dossierGallery[dossierPhotoIndex]?.caption || selectedStay.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0D1526]/90 via-transparent to-black/30 pointer-events-none" />

                      <button
                        type="button"
                        onClick={() => setSelectedStay(null)}
                        aria-label="Close stay details"
                        className="md:hidden absolute top-3 right-3 w-10 h-10 rounded-full bg-black/65 text-white flex items-center justify-center cursor-pointer"
                      >
                        <X size={18} />
                      </button>

                      <button
                        type="button"
                        onClick={() => openStayLightbox(selectedStay, dossierPhotoIndex)}
                        className="absolute top-3 left-3 px-3 py-1.5 rounded-lg bg-black/55 hover:bg-[#B45309] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Maximize2 size={12} />
                        <span>Fullscreen</span>
                      </button>

                      <div className="absolute bottom-3 left-4 right-4 text-white">
                        <p className="text-[11px] font-medium text-[#F5C563]">
                          {dossierGallery[dossierPhotoIndex]?.caption || selectedStay.packageInclusion}
                        </p>
                        <h3 className="font-serif font-bold text-lg sm:text-xl leading-tight mt-0.5">
                          {selectedStay.name}
                        </h3>
                      </div>
                    </div>

                    {dossierGallery.length > 1 && (
                      <div className="flex items-center gap-2 p-3 bg-[#0D1526] overflow-x-auto no-scrollbar">
                        {dossierGallery.map((item, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setDossierPhotoIndex(idx)}
                            className={`w-16 h-12 rounded-md overflow-hidden shrink-0 transition-all cursor-pointer ${
                              idx === dossierPhotoIndex
                                ? "ring-2 ring-[#F5C563] opacity-100"
                                : "opacity-55 hover:opacity-90"
                            }`}
                          >
                            <img
                              src={item.src}
                              alt={item.caption}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex-1 flex flex-col overflow-hidden bg-white">
                    <div className="hidden md:flex items-center justify-between px-6 py-4 border-b border-[#E6E2D3] shrink-0">
                      <div className="text-xs text-[#5A5A40]">
                        <span className="font-semibold text-[#B45309]">
                          {selectedStay.tier === "premium" ? "Premium Deluxe" : "Standard Stay"}
                        </span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span>{selectedStay.location}</span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span className="tabular-nums">{selectedStay.altitude}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedStay(null)}
                        aria-label="Close modal"
                        className="w-9 h-9 rounded-full bg-[#F1EDE3] hover:bg-[#E6E2D3] text-[#1B2A4A] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <X size={18} />
                      </button>
                    </div>

                    <div className="flex-1 overflow-y-auto overscroll-contain p-5 sm:p-6 space-y-5 text-xs sm:text-sm text-[#1B2A4A]">
                      <div>
                        <p className="text-xs text-[#B45309] font-semibold mb-1 md:hidden">
                          {selectedStay.location} · {selectedStay.altitude}
                        </p>
                        {selectedStay.hindiName && (
                          <p className="text-xs text-[#5A5A40] mb-1.5">{selectedStay.hindiName}</p>
                        )}
                        <p className="leading-relaxed text-[#475569]">{selectedStay.description}</p>
                      </div>

                      <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#E6E2D3]">
                        <div>
                          <div className="text-[11px] font-semibold text-[#5A5A40]">Room Category</div>
                          <div className="font-semibold text-[#1B2A4A] mt-0.5 text-xs sm:text-sm">
                            {selectedStay.roomType}
                          </div>
                        </div>
                        <div>
                          <div className="text-[11px] font-semibold text-[#5A5A40]">Allotment Mode</div>
                          <div className="font-semibold text-[#1B2A4A] mt-0.5 text-xs sm:text-sm">
                            {selectedStay.sharingType}
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-serif font-bold text-[#1B2A4A] text-base mb-2.5">
                          Included Amenities
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {selectedStay.amenities.map((item, idx) => (
                            <div
                              key={idx}
                              className="flex items-center gap-2 text-xs text-[#1B2A4A] py-1"
                            >
                              <CheckCircle2 size={14} className="text-emerald-700 shrink-0" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-[#FAF6EF] border border-[#E6E2D3] space-y-1">
                        <div className="font-bold text-xs text-[#1B2A4A] flex items-center gap-1.5">
                          <ShieldCheck size={15} className="text-[#B45309]" />
                          <span>GoTrek Pilgrim Inspection Guarantee</span>
                        </div>
                        <p className="text-xs leading-relaxed text-[#5A5A40]">
                          All yatris booked with GoTrek receive guaranteed hot water, clean heavy thermal bedding, and fresh pure-vegetarian Kumaoni meals prepared by native hosts.
                        </p>
                      </div>

                      <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => {
                            const stayName = `${selectedStay.name} (${selectedStay.location})`;
                            setSelectedStay(null);
                            if (onOpenInquiry) onOpenInquiry(stayName);
                          }}
                          className="flex-1 py-3 px-4 rounded-lg bg-[#1B2A4A] hover:bg-[#B45309] text-white font-semibold text-xs sm:text-sm text-center transition-colors cursor-pointer"
                        >
                          Inquire & Reserve for 2027
                        </button>

                        <a
                          href={`https://wa.me/917248285767?text=${encodeURIComponent(
                            `Namaste! I want to check availability for ${selectedStay.name} (${selectedStay.location}).`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-3 px-4 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs sm:text-sm text-center transition-colors flex items-center justify-center gap-1.5"
                        >
                          <span>WhatsApp Desk</span>
                          <ExternalLink size={13} />
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </motion.div>
  );
});

HotelsPage.displayName = "HotelsPage";

export default HotelsPage;
"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  CornersOut,
  ImageBroken,
  ImageSquare,
  SpinnerGap,
  WarningCircle,
  X,
} from "@phosphor-icons/react";
import {
  GALLERY_CATEGORIES,
  GALLERY_PHOTOS,
  type GalleryCategory,
  type GalleryPhoto,
} from "@/lib/venue-data";
import { trackVenueEvent } from "@/lib/analytics";
import { GaradPaarTrim } from "@/components/ui/BengaliMotifs";

type ViewportTier = "mobile" | "tablet" | "desktop";
type ImageLoadStatus = "loading" | "loaded" | "error";

interface IndexedPhoto {
  photo: GalleryPhoto;
  index: number;
}

function getColumnCount(
  tier: ViewportTier,
  activeCategory: GalleryCategory,
  total: number
): number {
  if (tier === "mobile") {
    return total <= 2 ? 1 : 2;
  }
  if (tier === "tablet") {
    return total <= 2 ? 2 : 3;
  }
  if (total <= 2) return 2;
  if (activeCategory === "Best captures") return 4;
  return 3;
}

function distributeIntoShortestColumns(
  photos: GalleryPhoto[],
  columnCount: number
): IndexedPhoto[][] {
  const columns: IndexedPhoto[][] = Array.from(
    { length: columnCount },
    () => []
  );
  const heights = Array<number>(columnCount).fill(0);

  photos.forEach((photo, index) => {
    let shortest = 0;
    for (let i = 1; i < columnCount; i += 1) {
      if (heights[i] < heights[shortest]) {
        shortest = i;
      }
    }
    columns[shortest].push({ photo, index });
    heights[shortest] += photo.height / photo.width;
  });

  return columns;
}

interface GalleryCardProps {
  photo: GalleryPhoto;
  index: number;
  sizes: string;
  priority: boolean;
  onOpen: (index: number, trigger: HTMLElement) => void;
}

function GalleryCard({
  photo,
  index,
  sizes,
  priority,
  onOpen,
}: GalleryCardProps) {
  const hasSrc = Boolean(photo.src && photo.src.trim().length > 0);
  const [status, setStatus] = useState<ImageLoadStatus>("loading");
  const [retryCount, setRetryCount] = useState(0);
  const effectiveStatus: ImageLoadStatus = hasSrc ? status : "error";

  const attachImgRef = useCallback((img: HTMLImageElement | null) => {
    if (!img || !img.complete) return;
    queueMicrotask(() => {
      setStatus(img.naturalWidth > 0 ? "loaded" : "error");
    });
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (effectiveStatus === "error") {
      if (!hasSrc) return;
      setStatus("loading");
      setRetryCount((c) => c + 1);
      return;
    }
    onOpen(index, e.currentTarget);
  };

  return (
    <button
      type="button"
      data-photo-id={photo.id}
      data-img-status={effectiveStatus}
      aria-busy={effectiveStatus === "loading"}
      onClick={handleClick}
      aria-label={
        effectiveStatus === "error"
          ? `${photo.title} — Image not loaded. Click to retry.`
          : `View ${photo.title} in fullscreen`
      }
      style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
      className="focus-dark group relative block w-full cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-espresso text-left transition-colors duration-300 hover:border-gold-light/60"
    >
      {hasSrc && effectiveStatus !== "error" ? (
        <Image
          key={`${photo.id}-${retryCount}`}
          ref={attachImgRef}
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          priority={priority}
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      ) : null}

      {effectiveStatus === "loading" ? (
        <div
          role="status"
          aria-live="polite"
          className="gallery-skeleton absolute inset-0 z-10 flex flex-col justify-between p-3"
        >
          <div className="flex flex-1 items-center justify-center">
            <ImageSquare
              className="h-7 w-7 text-gold-light/45"
              weight="duotone"
              aria-hidden="true"
            />
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="h-3.5 w-3/5 rounded bg-white/15" />
            <span className="sr-only">Loading {photo.title}…</span>
          </div>
        </div>
      ) : null}

      {effectiveStatus === "error" ? (
        <div
          role="status"
          className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-espresso/95 p-4 text-center"
        >
          <ImageBroken
            className="h-7 w-7 text-gold-light"
            weight="duotone"
            aria-hidden="true"
          />
          <p className="text-xs font-semibold text-ivory sm:text-sm">
            Image not loaded
          </p>
          {hasSrc ? (
            <span className="text-xs text-stone underline-offset-2 group-hover:text-gold-light group-hover:underline">
              Click to retry
            </span>
          ) : null}
        </div>
      ) : null}

      {effectiveStatus === "loaded" ? (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-obsidian/90 via-obsidian/30 to-transparent"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 px-2.5 pb-2 pt-6 sm:px-3 sm:pb-2.5">
            <span className="truncate font-display text-xs font-medium text-ivory drop-shadow-sm sm:text-sm">
              {photo.title}
            </span>
            <span
              aria-hidden="true"
              className="hidden h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/20 bg-obsidian/70 text-gold-light transition-colors duration-200 group-hover:border-gold-light group-hover:bg-burgundy group-hover:text-ivory sm:inline-flex"
            >
              <CornersOut className="h-3.5 w-3.5" weight="bold" />
            </span>
          </div>
        </>
      ) : null}
    </button>
  );
}

export function RealPhotoGallery() {
  const [activeCategory, setActiveCategory] =
    useState<GalleryCategory>("Best captures");
  const [viewportTier, setViewportTier] = useState<ViewportTier>("desktop");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [imgLoading, setImgLoading] = useState(false);
  const [imgError, setImgError] = useState(false);

  const triggerButtonRef = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const backdropMouseDownRef = useRef(false);
  const scrollFrameRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const updateTier = () => {
      if (window.matchMedia("(min-width: 1024px)").matches) {
        setViewportTier("desktop");
      } else if (window.matchMedia("(min-width: 640px)").matches) {
        setViewportTier("tablet");
      } else {
        setViewportTier("mobile");
      }
    };
    updateTier();
    window.addEventListener("resize", updateTier);
    return () => window.removeEventListener("resize", updateTier);
  }, []);

  const visiblePhotos = useMemo(() => {
    if (activeCategory === "Best captures") {
      return GALLERY_PHOTOS.filter((photo) => photo.featured);
    }
    return GALLERY_PHOTOS.filter((photo) => photo.category === activeCategory);
  }, [activeCategory]);

  const useLiveEventsFeatureLayout =
    activeCategory === "Live events" &&
    viewportTier === "desktop" &&
    visiblePhotos.length === 4;

  const columnCount = getColumnCount(
    viewportTier,
    activeCategory,
    visiblePhotos.length
  );

  const balancedColumns = useMemo(
    () => distributeIntoShortestColumns(visiblePhotos, columnCount),
    [visiblePhotos, columnCount]
  );

  const visibleCount = visiblePhotos.length;
  const activePhoto =
    lightboxIndex !== null && visiblePhotos[lightboxIndex]
      ? visiblePhotos[lightboxIndex]
      : null;

  const openLightbox = useCallback(
    (index: number, trigger: HTMLElement) => {
      triggerButtonRef.current = trigger;
      setImgLoading(true);
      setImgError(false);
      setLightboxIndex(index);
      const photo = visiblePhotos[index];
      if (photo) {
        trackVenueEvent("gallery_lightbox_open", { id: photo.id });
      }
    },
    [visiblePhotos]
  );

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    const trigger = triggerButtonRef.current;
    triggerButtonRef.current = null;
    if (trigger && trigger.isConnected) {
      requestAnimationFrame(() => trigger.focus());
    }
  }, []);

  const stepPhoto = useCallback(
    (delta: number) => {
      if (lightboxIndex === null || visibleCount === 0) return;
      setImgLoading(true);
      setImgError(false);
      setLightboxIndex((lightboxIndex + delta + visibleCount) % visibleCount);
    },
    [lightboxIndex, visibleCount]
  );

  useEffect(() => {
    if (scrollFrameRef.current) {
      scrollFrameRef.current.scrollTop = 0;
    }
  }, [activeCategory]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const shell = document.getElementById("page-shell");
    shell?.setAttribute("inert", "");
    requestAnimationFrame(() => closeButtonRef.current?.focus());

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        stepPhoto(1);
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepPhoto(-1);
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      shell?.removeAttribute("inert");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, stepPhoto]);

  const tileSizes =
    columnCount === 1
      ? "95vw"
      : columnCount === 2
        ? "(max-width: 768px) 48vw, 48vw"
        : columnCount === 3
          ? "(max-width: 768px) 48vw, 32vw"
          : "(max-width: 768px) 48vw, 24vw";

  return (
    <section
      id="gallery"
      className="scroll-mt-16 bg-obsidian pt-20 pb-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        <GaradPaarTrim className="mb-10 opacity-75" />
        <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-balance text-3xl font-medium tracking-tight text-white sm:text-4xl">
              Venue gallery
            </h2>
            <p className="mt-2 text-sm text-stone">
              {activeCategory === "Best captures"
                ? "Curated arrival-to-celebration sequence — scroll inside the frame or pick a space to see every capture."
                : `${visibleCount} photographs in ${activeCategory}. Click any frame to inspect in full detail.`}
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter venue photographs by space"
            className="flex max-w-full shrink-0 items-center gap-2 overflow-x-auto pb-1 lg:inline-flex lg:self-start lg:flex-nowrap lg:gap-1 lg:overflow-visible lg:rounded-full lg:border lg:border-white/12 lg:bg-espresso lg:p-1.5 xl:self-auto"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const pressed = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                    trackVenueEvent("gallery_filter_change", { category });
                  }}
                  className={`focus-dark inline-flex min-h-10 shrink-0 cursor-pointer items-center whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                    pressed
                      ? "bg-white text-[#121212] shadow-sm"
                      : "border border-white/15 bg-espresso text-ivory hover:bg-white/10 hover:text-white lg:border-transparent lg:bg-transparent"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative mt-8">
          <div
            ref={scrollFrameRef}
            tabIndex={0}
            aria-label={`${activeCategory} venue photographs`}
            className="focus-dark h-[520px] overflow-y-auto overflow-x-hidden pr-1 sm:h-[590px] lg:h-[650px] [scrollbar-color:rgba(212,175,55,0.45)_rgba(255,255,255,0.06)] [scrollbar-width:thin]"
          >
            {visiblePhotos.length === 0 ? (
              <div
                role="status"
                className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center"
              >
                <ImageBroken
                  className="h-10 w-10 text-gold-light"
                  weight="duotone"
                  aria-hidden="true"
                />
                <p className="font-display text-xl font-medium text-ivory">
                  Images not loaded
                </p>
                <p className="max-w-sm text-sm text-stone">
                  No photographs are available in this view right now. Choose
                  another space tab to browse the venue gallery.
                </p>
              </div>
            ) : useLiveEventsFeatureLayout ? (
              <div className="grid grid-cols-[minmax(0,35fr)_minmax(0,65fr)] items-start gap-2 sm:gap-2.5">
                <GalleryCard
                  photo={visiblePhotos[0]}
                  index={0}
                  sizes="34vw"
                  priority
                  onOpen={openLightbox}
                />
                <div className="flex flex-col gap-2 sm:gap-2.5">
                  <GalleryCard
                    photo={visiblePhotos[2]}
                    index={2}
                    sizes="62vw"
                    priority
                    onOpen={openLightbox}
                  />
                  <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
                    <GalleryCard
                      photo={visiblePhotos[1]}
                      index={1}
                      sizes="31vw"
                      priority
                      onOpen={openLightbox}
                    />
                    <GalleryCard
                      photo={visiblePhotos[3]}
                      index={3}
                      sizes="31vw"
                      priority
                      onOpen={openLightbox}
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex min-h-full items-start gap-2 sm:gap-2.5">
                {balancedColumns.map((col, colIdx) => (
                  <div
                    key={colIdx}
                    className="flex min-w-0 flex-1 flex-col gap-2 sm:gap-2.5"
                  >
                    {col.map(({ photo, index }) => (
                      <GalleryCard
                        key={photo.id}
                        photo={photo}
                        index={index}
                        sizes={tileSizes}
                        priority={
                          activeCategory === "Best captures" && index < 4
                        }
                        onOpen={openLightbox}
                      />
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {activePhoto !== null &&
      lightboxIndex !== null &&
      typeof document !== "undefined"
        ? createPortal(
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label={`${activePhoto.title}, Photograph ${
                lightboxIndex + 1
              } of ${visiblePhotos.length}`}
              onMouseDown={(e) => {
                backdropMouseDownRef.current = e.target === e.currentTarget;
              }}
              onClick={(e) => {
                if (
                  backdropMouseDownRef.current &&
                  e.target === e.currentTarget
                ) {
                  closeLightbox();
                }
                backdropMouseDownRef.current = false;
              }}
              className="fixed inset-0 z-50 flex flex-col justify-between bg-obsidian/95 p-4 backdrop-blur-sm sm:p-6"
            >
              <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 text-ivory">
                <div>
                  <p className="text-xs font-semibold text-gold-light tabular-nums">
                    {activePhoto.category} · {lightboxIndex + 1} /{" "}
                    {visiblePhotos.length}
                  </p>
                  <h3 className="font-display text-xl font-semibold text-ivory sm:text-2xl">
                    {activePhoto.title}
                  </h3>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close photograph viewer"
                  className="focus-dark inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-white/25 bg-[#0a0a0a] text-ivory transition-colors hover:border-gold-light hover:bg-burgundy"
                >
                  <X className="h-5 w-5" weight="bold" aria-hidden="true" />
                </button>
              </div>

              <div className="relative mx-auto my-4 flex min-h-0 w-full max-w-5xl flex-1 items-center justify-center">
                {imgLoading && !imgError ? (
                  <div
                    aria-live="polite"
                    className="gallery-skeleton absolute flex aspect-[4/3] max-h-[65dvh] w-full max-w-3xl flex-col items-center justify-center gap-3 rounded-xl border border-white/15 p-6 text-ivory"
                  >
                    <SpinnerGap
                      className="h-7 w-7 animate-spin text-gold-light"
                      weight="bold"
                      aria-hidden="true"
                    />
                    <span className="text-sm">Loading venue photograph…</span>
                  </div>
                ) : null}

                {imgError ? (
                  <div
                    role="alert"
                    className="flex max-w-md flex-col items-center gap-3 border border-white/20 bg-obsidian p-6 text-center text-ivory"
                  >
                    <WarningCircle
                      className="h-8 w-8 text-gold-light"
                      weight="bold"
                      aria-hidden="true"
                    />
                    <p className="text-sm font-medium">Image not loaded</p>
                    <p className="text-xs text-stone">
                      Unable to load this photograph preview right now.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setImgError(false);
                        setImgLoading(true);
                      }}
                      className="focus-dark btn-square min-h-11 cursor-pointer px-4 py-2 text-sm"
                    >
                      Retry loading
                    </button>
                  </div>
                ) : (
                  <Image
                    key={activePhoto.id}
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    width={activePhoto.width}
                    height={activePhoto.height}
                    onLoad={() => setImgLoading(false)}
                    onError={() => {
                      setImgLoading(false);
                      setImgError(true);
                    }}
                    sizes="95vw"
                    className={`max-h-[70dvh] w-auto max-w-full object-contain transition-opacity duration-200 ${
                      imgLoading ? "opacity-0" : "opacity-100"
                    }`}
                  />
                )}
              </div>

              <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 pt-3 text-ivory">
                <p className="text-sm text-stone">{activePhoto.caption}</p>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepPhoto(-1)}
                    aria-label="Previous photograph"
                    className="focus-dark inline-flex min-h-11 cursor-pointer items-center gap-2 border border-white/25 bg-[#0a0a0a] px-4 py-2 text-sm font-semibold text-ivory transition-colors hover:border-gold-light hover:bg-burgundy"
                  >
                    <ArrowLeft
                      className="h-4 w-4"
                      weight="bold"
                      aria-hidden="true"
                    />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => stepPhoto(1)}
                    aria-label="Next photograph"
                    className="focus-dark inline-flex min-h-11 cursor-pointer items-center gap-2 border border-white/25 bg-[#0a0a0a] px-4 py-2 text-sm font-semibold text-ivory transition-colors hover:border-gold-light hover:bg-burgundy"
                  >
                    <span>Next</span>
                    <ArrowRight
                      className="h-4 w-4"
                      weight="bold"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </section>
  );
}

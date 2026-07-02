"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export type GalleryPhoto = {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
};

type PhotoGalleryProps = {
  photos: GalleryPhoto[];
  emptyMessage: string;
  variant?: "standard" | "portrait" | "journal";
};

const imageSizes =
  "(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) calc((100vw - 112px) / 2), 400px";

export function PhotoGallery({
  photos,
  emptyMessage,
  variant = "standard",
}: PhotoGalleryProps) {
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);

  useEffect(() => {
    if (!activePhoto) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActivePhoto(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activePhoto]);

  if (photos.length === 0) {
    return (
      <div className="flex min-h-80 items-end border border-white/12 bg-white/[0.025] p-6 sm:p-8">
        <p className="max-w-sm text-base leading-7 text-white/50">
          {emptyMessage}
        </p>
      </div>
    );
  }

  return (
    <>
      <div
        className={
          variant === "journal"
            ? "columns-1 gap-6 sm:columns-2 sm:gap-10 lg:columns-3 lg:gap-12"
            : "columns-1 gap-6 sm:columns-2 sm:gap-8 lg:columns-3"
        }
      >
        {photos.map((photo, index) => (
          <figure
            key={photo.id}
            className={
              variant === "journal"
                ? `break-inside-avoid ${index % 3 === 1 ? "mb-8 sm:mb-14 sm:pt-10" : "mb-8 sm:mb-10"} ${index % 5 === 2 ? "lg:pt-24" : ""}`
                : "mb-6 break-inside-avoid sm:mb-8"
            }
          >
            <button
              type="button"
              onClick={() => setActivePhoto(photo)}
              className="group block w-full cursor-zoom-in text-left"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes={imageSizes}
                quality={90}
                className={`h-auto w-full border border-white/10 bg-white/[0.025] transition duration-500 ${
                  variant === "portrait"
                    ? "group-hover:scale-[1.015] group-hover:border-white/35 group-hover:opacity-90"
                    : variant === "journal"
                      ? "group-hover:-translate-y-2 group-hover:border-white/30 group-hover:opacity-90"
                      : "group-hover:-translate-y-1 group-hover:border-white/35 group-hover:opacity-90"
                }`}
              />
            </button>
          </figure>
        ))}
      </div>

      {activePhoto ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 pt-20 backdrop-blur-sm sm:p-10"
          role="dialog"
          aria-modal="true"
          onClick={() => setActivePhoto(null)}
        >
          <button
            type="button"
            className="absolute right-4 top-4 inline-flex min-h-11 items-center px-2 text-xs font-medium uppercase tracking-[0.24em] text-white/60 transition-colors duration-300 hover:text-white sm:right-10 sm:top-10"
            onClick={() => setActivePhoto(null)}
          >
            Close
          </button>

          <Image
            src={activePhoto.src}
            alt={activePhoto.alt}
            width={activePhoto.width}
            height={activePhoto.height}
            sizes="100vw"
            quality={95}
            className="h-auto max-h-[78svh] w-auto max-w-full object-contain sm:max-h-[85vh]"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      ) : null}
    </>
  );
}

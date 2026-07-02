"use client";

import { useEffect, useState } from "react";

export type GalleryPhoto = {
  id: string;
  src: string;
  alt: string;
};

type LiveEventsGalleryProps = {
  photos: GalleryPhoto[];
};

export function LiveEventsGallery({ photos }: LiveEventsGalleryProps) {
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
          Add images to /public/live-events and they will appear here.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="columns-1 gap-6 sm:columns-2 sm:gap-8 lg:columns-3">
        {photos.map((photo) => (
          <figure key={photo.id} className="mb-6 break-inside-avoid sm:mb-8">
            <button
              type="button"
              onClick={() => setActivePhoto(photo)}
              className="group block w-full cursor-zoom-in text-left"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.src}
                alt={photo.alt}
                className="h-auto w-full border border-white/10 bg-white/[0.025] transition duration-500 group-hover:-translate-y-1 group-hover:border-white/35 group-hover:opacity-90"
              />
            </button>
          </figure>
        ))}
      </div>

      {activePhoto ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 pt-20 backdrop-blur-sm transition-opacity duration-300 sm:p-10"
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

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={activePhoto.src}
            alt={activePhoto.alt}
            className="max-h-[78svh] max-w-full object-contain transition duration-300 sm:max-h-[85vh]"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      ) : null}
    </>
  );
}

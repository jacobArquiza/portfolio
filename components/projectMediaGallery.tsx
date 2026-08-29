"use client";

import { useRef } from "react";

import type { ProjectMedia } from "@/types/project";

type ProjectMediaGalleryProps = {
  media: ProjectMedia[];
};

export default function ProjectMediaGallery({
  media,
}: ProjectMediaGalleryProps) {
  const carouselRef =
    useRef<HTMLDivElement>(null);

  function goToSlide(index: number) {
    const carousel =
      carouselRef.current;

    if (!carousel) {
      return;
    }

    carousel.scrollTo({
      left:
        carousel.clientWidth * index,
      behavior: "smooth",
    });
  }

  // One media item doesn't need a carousel.
  if (media.length === 1) {
    const item = media[0];

    if (item.type === "image") {
      return (
        <div className="mx-auto w-[95%]">
          <img
            src={item.url}
            alt={item.alt ?? ""}
            className="
              h-auto
              w-full
              rounded-lg
            "
          />
        </div>
      );
    }

    if (item.type === "video") {
      return (
        <div className="mx-auto w-[95%]">
          <video
            src={item.url}
            controls
            className="
              h-auto
              w-full
              rounded-lg
            "
          />
        </div>
      );
    }
  }

  return (
    <div className="mx-auto w-[95%]">
      <div
        ref={carouselRef}
        className="
          carousel
          aspect-video
          w-full
          overflow-hidden
          rounded-lg
        "
      >
        {media.map((item) => (
          <div
            key={item.url}
            className="
              carousel-item
              h-full
              w-full
            "
          >
            {item.type === "image" && (
              <img
                src={item.url}
                alt={item.alt ?? ""}
                className="
                  h-full
                  w-full
                  object-cover
                  object-bottom
                "
              />
            )}

            {item.type === "video" && (
              <video
                src={item.url}
                controls
                className="
                  h-full
                  w-full
                  object-cover
                  object-bottom
                "
              />
            )}
          </div>
        ))}
      </div>

      <div className="mt-2 flex justify-center gap-2">
        {media.map((_, index) => (
          <button
            key={index}
            onClick={() =>
              goToSlide(index)
            }
            className="btn btn-xs"
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
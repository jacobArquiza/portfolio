"use client";

import { useRef } from "react";
import type { ProjectMedia } from "@/types/project";

type ProjectMediaGalleryProps = {
  media: ProjectMedia[];
};

export default function ProjectMediaGallery({
  media,
}: ProjectMediaGalleryProps) {
  const carouselRef = useRef<HTMLDivElement>(null);

  function goToSlide(index: number) {
    const carousel = carouselRef.current;

    if (!carousel) {
      return;
    }

    carousel.scrollTo({
      left: carousel.clientWidth * index,
      behavior: "smooth",
    });
  }

  // Single image/video: preserve natural dimensions.
  if (media.length === 1) {
    const item = media[0];

    if (item.type === "image") {
      return (
        <div className="project-image-preview rounded-md">
          <img
            src={item.url}
            alt={item.alt ?? ""}
            className="
              mx-auto
              h-auto
              w-[95%]
              bg-cover
              bg-center
              py-[2.5%]
            "
          />
        </div>
      );
    }

    return (
      <div className="project-image-preview rounded-md">
        <video
          src={item.url}
          controls
          className="
            mx-auto
            h-auto
            w-[95%]
            py-[2.5%]
          "
        />
      </div>
    );
  }

  // Multiple items: legacy-style 16:9 carousel.
  return (
    <>
      <div className="relative mx-auto aspect-video w-[95%]">
        <div
          ref={carouselRef}
          className="
            carousel
            project-image-preview
            absolute
            left-0
            top-0
            h-full
            w-full
            overflow-hidden
          "
        >
          {media.map((item) => (
            <div
              key={item.url}
              className="carousel-item h-full w-full"
            >
              {item.type === "image" && (
                <img
                  src={item.url}
                  alt={item.alt ?? ""}
                  className="h-full w-full object-cover"
                />
              )}

              {item.type === "video" && (
                <video
                  src={item.url}
                  controls
                  className="h-full w-full object-cover"
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="flex w-full justify-center gap-2 py-2">
        {media.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className="btn btn-xs"
          >
            {index + 1}
          </button>
        ))}
      </div>
    </>
  );
}
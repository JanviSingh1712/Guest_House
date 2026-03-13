"use client";

import * as React from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { ArrowLeft, Heart, ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const ProductImageCard = ({
  title = "Room Details",
  images,
  initialIndex = 0,
  onIndexChange,
  className,
}) => {
  const [index, setIndex] = useState(initialIndex);
  const navigate = useNavigate();

  const setSafeIndex = (i) => {
    const next = (i + images.length) % images.length;
    setIndex(next);
    onIndexChange?.(next);
  };

  const prev = () => setSafeIndex(index - 1);
  const next = () => setSafeIndex(index + 1);

  const goBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
      return;
    }
    navigate("/rooms");
  };

  if (!images?.length) return null;

  return (
    <Card
      className={cn(
        "relative mx-auto w-full max-w-3xl rounded-3xl border-border bg-card/70 p-4 shadow-sm",
        className
      )}
    >
      {/* Header row */}
      <div className="flex items-center justify-between">
        <Button
          type="button"
          size="icon"
          className="rounded-full"
          aria-label="Go back"
          onClick={goBack}
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>

        <h2 className="text-xl font-semibold sm:text-2xl">{title}</h2>

        <Button size="icon" className="rounded-full" aria-label="Favorite">
          <Heart className="h-4 w-4" />
        </Button>
      </div>

      <div className="my-4" />

      {/* Content grid */}
      <div className="grid grid-cols-12 gap-4">
        {/* Thumbnails */}
        <div className="order-2 col-span-12 sm:order-1 sm:col-span-3">
          <div className="flex gap-3 sm:flex-col">
            {images.map((img, i) => {
              const active = i === index;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSafeIndex(i)}
                  aria-pressed={active}
                  className={cn(
                    "relative overflow-hidden rounded-xl border p-0 outline-none transition",
                    "focus-visible:ring-2 focus-visible:ring-ring",
                    active
                      ? "border-foreground"
                        : "border-border hover:border-foreground/50"
                  )}
                >
                  <img
                    src={img.thumbSrc ?? img.src}
                    alt={img.alt ?? `Thumbnail ${i + 1}`}
                    className="h-20 w-20 object-cover sm:h-16 sm:w-full"
                    loading={i === 0 ? "eager" : "lazy"}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Main image */}
        <div className="order-1 col-span-12 sm:order-2 sm:col-span-9">
          <div className="relative">
            <div className="relative overflow-hidden rounded-3xl bg-muted">
              <img
                src={images[index].src}
                alt={images[index].alt ?? "Selected view"}
                className="h-full w-full rounded-3xl object-contain"
              />
            </div>

            {/* Next/Prev controls */}
            <div className="pointer-events-none absolute inset-y-0 left-0 right-0 flex items-center justify-between px-3 sm:px-4">
              <Button
                size="icon"
                type="button"
                className="pointer-events-auto h-10 w-10 rounded-full bg-black/70 text-white shadow-lg ring-1 ring-white/50 backdrop-blur hover:bg-black/85"
                onClick={prev}
                aria-label="Previous image"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button
                size="icon"
                type="button"
                className="pointer-events-auto h-10 w-10 rounded-full bg-black/70 text-white shadow-lg ring-1 ring-white/50 backdrop-blur hover:bg-black/85"
                onClick={next}
                aria-label="Next image"
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

type ProjectGalleryProps = {
  images: string[];
  alts?: string[] | undefined;
  alt: string;
};

export function ProjectGallery({ images, alts, alt }: ProjectGalleryProps) {
  const [api, setApi] = useState<CarouselApi>();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const canCycle = images.length > 1;

  useEffect(() => {
    if (!api) {
      return;
    }

    const onSelect = () => setSelectedIndex(api.selectedScrollSnap());
    onSelect();
    api.on("select", onSelect);

    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  if (images.length === 0) {
    return null;
  }

  return (
    <Carousel opts={{ loop: canCycle, align: "start" }} setApi={setApi} className="mt-10 w-full">
      <div className="shadow-lift overflow-hidden rounded-[40px]">
        <CarouselContent className="ml-0">
          {images.map((src, index) => (
            <CarouselItem key={src} className="pl-0">
              <div className="relative aspect-16/10 w-full bg-sand">
                <Image
                  src={src}
                  alt={alts?.[index] ?? `${alt} ${index + 1}`}
                  fill
                  priority={index === 0}
                  sizes="(min-width: 896px) 896px, 100vw"
                  className="object-cover object-top"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </div>
      {canCycle ? (
        <>
          <CarouselPrevious className="left-3 z-10 size-11 border-border bg-background/80 hover:bg-background" />
          <CarouselNext className="right-3 z-10 size-11 border-border bg-background/80 hover:bg-background" />
          <p className="mt-3 text-center text-sm text-muted-foreground">
            {selectedIndex + 1} of {images.length}
          </p>
        </>
      ) : null}
    </Carousel>
  );
}

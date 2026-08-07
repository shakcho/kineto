"use client";

import * as React from "react";
import useEmblaCarousel, {
  type UseEmblaCarouselType,
} from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/cn";

type EmblaApi = UseEmblaCarouselType[1];

interface CarouselContextValue {
  emblaRef: UseEmblaCarouselType[0];
  api: EmblaApi;
  selected: number;
  snaps: number[];
  canPrev: boolean;
  canNext: boolean;
  scrollPrev: () => void;
  scrollNext: () => void;
  scrollTo: (i: number) => void;
}

const CarouselContext = React.createContext<CarouselContextValue | null>(null);

function useCarousel() {
  const ctx = React.useContext(CarouselContext);
  if (!ctx) throw new Error("Carousel components must be used within <Carousel>");
  return ctx;
}

export interface CarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  loop?: boolean;
  align?: "start" | "center" | "end";
}

const Carousel = React.forwardRef<HTMLDivElement, CarouselProps>(
  ({ className, loop = false, align = "start", children, ...props }, ref) => {
    const [emblaRef, api] = useEmblaCarousel({ loop, align });
    const [selected, setSelected] = React.useState(0);
    const [snaps, setSnaps] = React.useState<number[]>([]);
    const [canPrev, setCanPrev] = React.useState(false);
    const [canNext, setCanNext] = React.useState(false);

    const onSelect = React.useCallback(() => {
      if (!api) return;
      setSelected(api.selectedScrollSnap());
      setCanPrev(api.canScrollPrev());
      setCanNext(api.canScrollNext());
    }, [api]);

    React.useEffect(() => {
      if (!api) return;
      setSnaps(api.scrollSnapList());
      onSelect();
      api.on("select", onSelect);
      api.on("reInit", onSelect);
      return () => {
        api.off("select", onSelect);
        api.off("reInit", onSelect);
      };
    }, [api, onSelect]);

    const value: CarouselContextValue = {
      emblaRef,
      api,
      selected,
      snaps,
      canPrev,
      canNext,
      scrollPrev: () => api?.scrollPrev(),
      scrollNext: () => api?.scrollNext(),
      scrollTo: (i) => api?.scrollTo(i),
    };

    return (
      <CarouselContext.Provider value={value}>
        <div ref={ref} className={cn("relative", className)} role="region" aria-roledescription="carousel" {...props}>
          {children}
        </div>
      </CarouselContext.Provider>
    );
  }
);
Carousel.displayName = "Carousel";

const CarouselContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { emblaRef } = useCarousel();
  return (
    <div ref={emblaRef} className="overflow-hidden">
      <div ref={ref} className={cn("flex -ml-4", className)} {...props} />
    </div>
  );
});
CarouselContent.displayName = "CarouselContent";

const CarouselItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    role="group"
    aria-roledescription="slide"
    className={cn("min-w-0 shrink-0 grow-0 basis-full pl-4", className)}
    {...props}
  />
));
CarouselItem.displayName = "CarouselItem";

const CarouselPrevious = React.forwardRef<
  HTMLButtonElement,
  React.HTMLAttributes<HTMLButtonElement>
>(({ className, ...props }, ref) => {
  const { scrollPrev, canPrev } = useCarousel();
  return (
    <button
      ref={ref}
      type="button"
      aria-label="Previous slide"
      onClick={scrollPrev}
      disabled={!canPrev}
      className={cn(
        "inline-flex size-9 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-soft transition-colors hover:bg-accent disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className
      )}
      {...props}
    >
      <ChevronLeft className="size-4" />
    </button>
  );
});
CarouselPrevious.displayName = "CarouselPrevious";

const CarouselNext = React.forwardRef<
  HTMLButtonElement,
  React.HTMLAttributes<HTMLButtonElement>
>(({ className, ...props }, ref) => {
  const { scrollNext, canNext } = useCarousel();
  return (
    <button
      ref={ref}
      type="button"
      aria-label="Next slide"
      onClick={scrollNext}
      disabled={!canNext}
      className={cn(
        "inline-flex size-9 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-soft transition-colors hover:bg-accent disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className
      )}
      {...props}
    >
      <ChevronRight className="size-4" />
    </button>
  );
});
CarouselNext.displayName = "CarouselNext";

const CarouselDots = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { snaps, selected, scrollTo } = useCarousel();
  return (
    <div ref={ref} className={cn("flex items-center justify-center gap-2", className)} {...props}>
      {snaps.map((_, i) => (
        <button
          key={i}
          type="button"
          aria-label={`Go to slide ${i + 1}`}
          onClick={() => scrollTo(i)}
          className={cn(
            "h-2 rounded-full transition-[width,background-color] duration-200 ease-out",
            i === selected ? "w-5 bg-brand" : "w-2 bg-border hover:bg-muted-foreground/50"
          )}
        />
      ))}
    </div>
  );
});
CarouselDots.displayName = "CarouselDots";

export {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  CarouselDots,
};

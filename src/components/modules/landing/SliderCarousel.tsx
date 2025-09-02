import * as React from "react";

import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

export function SliderCarousel() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);

  const [count, setCount] = React.useState(0);

  console.log(count);

  const sliderItems = [
    {
      title: "Welcome to digital wallet",
      img: "",
    },
    {
      title: "Sales Going On",
      img: "",
    },
  ];

  React.useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  return (
    <div className='mx-auto'>
      <Carousel setApi={setApi} className='w-full relative'>
        <CarouselContent>
          {sliderItems?.map((item, index) => (
            <CarouselItem key={index}>
              <Card className='rounded-none'>
                <CardContent className='flex items-center justify-center p-6'>
                  <h2>{item.title}</h2>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* control button */}
        <CarouselPrevious className='translate-x-13' />
        <CarouselNext className='-translate-x-13' />
      </Carousel>

      {/* bottom carousel visualizer */}
      <div className='py-2 text-sm flex gap-3 justify-center'>
        {Array.from({ length: sliderItems.length }).map((_, index) => (
          <span
            className={cn(
              "block w-[12px] h-[12px] bg-red-900 rounded-full",
              index + 1 === current && "border-2 border-white"
            )}
          ></span>
        ))}
      </div>
    </div>
  );
}

"use client";

import { useRef } from "react";
import Image from "next/image";
import { useInView } from "framer-motion";
import { cn } from "@/lib/utils";

interface RevealImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
  containerClassName?: string;
  overlay?: string;
}

const BLUR_DATA_URL =
  "data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect width='400' height='300' fill='%23EDE7DB'/%3E%3C/svg%3E";

export function RevealImage({
  src,
  alt,
  fill,
  width,
  height,
  sizes,
  priority = false,
  className,
  containerClassName,
  overlay,
}: RevealImageProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div
      ref={ref}
      className={cn(
        "img-reveal relative overflow-hidden",
        isInView && "revealed",
        containerClassName
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill={fill}
        width={!fill ? width : undefined}
        height={!fill ? height : undefined}
        sizes={sizes}
        priority={priority}
        placeholder="blur"
        blurDataURL={BLUR_DATA_URL}
        className={cn("object-cover", className)}
      />
      {overlay && <div className={cn("absolute inset-0", overlay)} />}
    </div>
  );
}

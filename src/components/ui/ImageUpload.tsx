"use client";

import { cn } from "@/lib/cn";
import Image from "next/image";
import { useRef } from "react";
import { Button } from "./Button";

/**
 * Client-only banner upload — reads file as data URL (no Cloudinary).
 * Interview: FileReader turns the image into a string we can store in localStorage.
 */
export function ImageUpload({
  value,
  onChange,
  className,
}: {
  value: string;
  onChange: (url: string) => void;
  className?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  function onFile(file: File | undefined) {
    if (!file) return;
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") onChange(reader.result);
    };
    reader.readAsDataURL(file);
  }

  return (
    <div className={cn("space-y-3", className)}>
      <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-line bg-paper">
        {value ? (
          // data: URLs need unoptimized; http banners use next/image normally
          value.startsWith("data:") ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={value}
              alt="Banner preview"
              className="h-full w-full object-cover"
            />
          ) : (
            <Image
              src={value}
              alt="Banner preview"
              fill
              className="object-cover"
              sizes="(max-width:768px) 100vw, 640px"
              unoptimized={value.includes("unsplash")}
            />
          )
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-muted">
            Banner preview
          </div>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={() => inputRef.current?.click()}
        >
          Upload image
        </Button>
        {value ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => onChange("")}
          >
            Remove
          </Button>
        ) : null}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => onFile(e.target.files?.[0])}
      />
    </div>
  );
}

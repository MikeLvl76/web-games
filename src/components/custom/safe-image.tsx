"use client";

import { LucideIcon } from "lucide-react";
import Image, { ImageProps } from "next/image";
import { useState } from "react";

type Props = {
  fallbackMessage?: string;
  fallbackIcon?: LucideIcon;
  NextImageProps: ImageProps;
};

export default function SafeImage(props: Props) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className="flex flex-col justify-center items-center gap-2 sm:gap-4 bg-slate-200 dark:bg-slate-800 w-42 h-42 sm:w-50 sm:h-50 rounded-full border-2 border-slate-700 dark:border-slate-400">
        {props.fallbackIcon && (
          <props.fallbackIcon className="size-6 sm:size-8 text-slate-700 dark:text-slate-400" />
        )}
        {props.fallbackMessage && (
          <span className="text-sm sm:text-md font-medium text-slate-700 dark:text-slate-400">
            {props.fallbackMessage}
          </span>
        )}
      </div>
    );
  }

  return <Image {...props.NextImageProps} onError={() => setError(true)} />;
}

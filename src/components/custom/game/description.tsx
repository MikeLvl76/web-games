"use client";

import { GameDescription } from "@/lib/utils";
import { Heart, HeartPlus, ImageIcon } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useStorageContext } from "../../provider/storage";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import GameTimeIcon from "./time-icon";
import GameTypeIcon from "./type-icon";
import SafeImage from "../safe-image";

type Props = {
  description: GameDescription;
};

export default function Description({ description }: Props) {
  const { name, url, estimatedPlaytime, type, filepath } = description;
  const { content, setContent } = useStorageContext();
  const [added, setAdded] = useState(content.favoriteGames.includes(name));

  return (
    <div className="w-full h-full rounded-full bg-none">
      <Link href={url}>
        <div className="relative w-42 h-42 sm:w-50 sm:h-50 group overflow-hidden">
          <SafeImage
            fallbackIcon={ImageIcon}
            fallbackMessage="Missing image"
            NextImageProps={{
              alt: name,
              src: filepath,
              fill: true,
              preload: true,
              sizes: "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
              className: "object-cover rounded-full",
            }}
          />
          <div
            className="absolute top-0 left-0 w-full flex flex-row items-center justify-between gap-2 -translate-y-full group-hover:translate-y-0
               bg-white/0 text-slate-200 p-2 text-center transition-all duration-500"
          >
            <Tooltip>
              <TooltipTrigger>
                <div className="flex flex-row justify-between items-center p-1 bg-black rounded-2xl">
                  <p className="text-left text-sm font-medium text-slate-200 p-2 w-fit h-fit">
                    {name}
                  </p>
                  {added ? (
                    <Heart
                      size={20}
                      color="white"
                      fill="white"
                      className="text-sm font-medium bg-none p-1 w-fit h-fit hover:cursor-pointer"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();

                        setContent((prev) => ({
                          ...prev,
                          favoriteGames: prev.favoriteGames.filter(
                            (_n) => _n !== name,
                          ),
                        }));

                        setAdded(!added);
                      }}
                    />
                  ) : (
                    <HeartPlus
                      size={20}
                      color="white"
                      className="text-sm font-medium bg-none p-1 w-fit h-fit hover:cursor-pointer"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();

                        setContent((prev) => ({
                          ...prev,
                          favoriteGames: [...prev.favoriteGames, name],
                        }));

                        setAdded(!added);
                      }}
                    />
                  )}
                </div>
              </TooltipTrigger>
              <TooltipContent className="bg-black">
                <p className="text-white text-[14px]">
                  {added ? "Added" : "Add"} to favorite games.
                </p>
              </TooltipContent>
            </Tooltip>
          </div>
          <div
            className="absolute bottom-0 left-0 w-full flex flex-row items-center justify-end gap-2 translate-y-full group-hover:translate-y-0
               bg-white/0 text-white p-2 text-center transition-all duration-500"
          >
            <GameTimeIcon playtime={estimatedPlaytime} />
            <GameTypeIcon gameType={type} />
          </div>
        </div>
      </Link>
    </div>
  );
}

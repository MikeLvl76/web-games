"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { GameDescription } from "@/lib/utils";
import { useEffect, useState } from "react";

type Props = {
  onSearch: (search: string, type: GameDescription["type"] | undefined) => void;
};

export default function GameSearchBar({ onSearch }: Props) {
  const [name, setName] = useState("");
  const [type, setType] = useState<GameDescription["type"] | undefined>();

  useEffect(() => {
    onSearch(name, type);
  }, [name, type]);

  return (
    <div className="flex flex-row items-center px-2 py-4 gap-8 min-w-6/11 sm:w-1/2 h-12 sm:h-16 bg-slate-300 dark:bg-slate-200 shadow-lg/30 rounded-xl">
      <div className="flex flex-1 min-w-32 px-2 py-1 border-r-2 border-r-slate-400 dark:border-r-slate-500">
        <input
          type="text"
          placeholder="Search by name..."
          onChange={(e) => setName(e.target.value)}
          className="w-full focus:outline-none text-sm lg:text-lg"
        />
      </div>
      <div className="flex p-2">
        <Select
          defaultValue="None"
          onValueChange={(value) => {
            setType(
              value === "None" ? undefined : (value as GameDescription["type"]),
            );
          }}
        >
          <SelectTrigger className="font-medium text-sm md:text-md lg:text-lg border-none outline-none focus:outline-none hover:cursor-pointer">
            <SelectValue placeholder="..."/>
          </SelectTrigger>
          <SelectContent className="bg-slate-200 dark:bg-slate-100 border-none focus:outline-none">
            {[
              { value: "None", text: "All" },
              { value: "solo", text: "Solo" },
              { value: "puzzle", text: "Puzzle" },
              { value: "versus", text: "Versus" },
            ].map(({ value, text }, i) => (
              <SelectItem
                key={i}
                value={value}
                className="text-sm md:text-md lg:text-lg font-bold hover:cursor-pointer hover:bg-slate-300"
              >
                {text}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

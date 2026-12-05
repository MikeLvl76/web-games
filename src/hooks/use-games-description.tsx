"use client";

import gameList from "@/data/games.json";
import { GameDescription } from "@/lib/utils";
import { useMemo } from "react";

type Props = {
  sort?: "asc" | "desc";
  filter?: (
    value: GameDescription,
    index: number,
    array: GameDescription[],
  ) => boolean;
};

export function useGamesDescription({ sort, filter }: Props = {}) {
  const descriptions = useMemo(() => {
    const _descriptions: GameDescription[] = gameList as GameDescription[];

    if (filter) {
      _descriptions.splice(
        0,
        _descriptions.length,
        ..._descriptions.filter(filter),
      );
    }

    if (sort) {
      _descriptions.splice(
        0,
        _descriptions.length,
        ..._descriptions.sort((a, b) =>
          sort === "asc"
            ? a.name.localeCompare(b.name)
            : b.name.localeCompare(a.name),
        ),
      );
    }

    return _descriptions;
  }, [filter, sort]);

  return descriptions;
}

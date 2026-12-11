"use client";

import Description from "./description";
import { GameDescription } from "@/lib/utils";
import { Pagination as PaginationType } from "@/hooks/use-pagination";
import GameSearchBar from "./search-bar";
import Pagination from "../pagination";

type Props = {
  pagination: PaginationType<GameDescription>;
  onSearch: (name: string, type: GameDescription["type"] | undefined) => void;
};

export default function GamesDescriptionList({ pagination, onSearch }: Props) {
  return (
    <div className="flex flex-col w-full h-full items-center p-2 gap-4 sm:gap-8 bg-slate-200 dark:bg-slate-800">
      <GameSearchBar onSearch={onSearch} />
      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 justify-center gap-2 sm:gap-8">
        {pagination.data.map((description) => (
          <li
            key={description.id}
            className="flex items-center justify-center rounded-full w-48 h-48 hover:shadow-xl/50 hover:cursor-pointer hover:scale-105 transition duration-400 ease-in-out"
          >
            <Description description={description} />
          </li>
        ))}
      </ul>
      <Pagination
        text={`${pagination.pageNumber}/${pagination.totalPages}`}
        onFirst={pagination.first}
        onPrevious={pagination.previous}
        onNext={pagination.next}
        onLast={pagination.last}
      />
    </div>
  );
}

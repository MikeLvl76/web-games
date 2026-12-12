"use client";

import GamesDescriptionList from "@/components/custom/game/description-list";
import { useStorageContext } from "@/components/provider/storage";
import { useGamesDescription } from "@/hooks/use-games-description";
import { usePagination } from "@/hooks/use-pagination";
import { GameDescription } from "@/lib/utils";

export default function FavoriteGamesPage() {
  const { content } = useStorageContext();
  const descriptions = useGamesDescription({
    filter: (item) => content.favoriteGames.includes(item.name),
    sort: "asc",
  });
  const pagination = usePagination<GameDescription>();

  return (
    <div className="flex max-w-screen max-h-screen p-2">
      <GamesDescriptionList
        pagination={pagination}
        onSearch={(name, type) => {
          const compareNames = (_name: string) =>
            _name.toLowerCase().startsWith(name.toLowerCase());

          const compareTypes = (_type: GameDescription["type"]) =>
            _type === type;

          const _descriptions = [];

          if (name.length > 0 && !type) {
            _descriptions.push(
              ...descriptions.filter(({ name }) => compareNames(name)),
            );
          } else if (type && name.length === 0) {
            _descriptions.push(
              ...descriptions.filter(
                ({ name, type }) => compareNames(name) && compareTypes(type),
              ),
            );
          } else if (name.length === 0 && !type) {
            _descriptions.push(...descriptions);
          }

          pagination.paginate(_descriptions);
        }}
      />
    </div>
  );
}

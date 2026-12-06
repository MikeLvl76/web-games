"use client";

import { Player, Tile } from "../../../hooks/games/checkers/use-utils";
import { CrownIcon } from "lucide-react";

type Props = {
  tiles: Tile[];
  currentTile: Tile;
  currentIndex: number;
  selectedIndex: number;
  currentPlayer: Player;
  onClick: (tile: Tile, index: number) => void;
};

export default function BoardTile(props: Props) {
  const isSelected = props.selectedIndex === props.currentIndex;
  const canMoveHere =
    props.currentPlayer.nextMove?.indices.includes(props.currentIndex) &&
    props.selectedIndex !== -1 &&
    props.tiles[props.selectedIndex].piece?.color === props.currentPlayer.color;

  return (
    <span
      data-tile-color={
        (Math.floor(props.currentIndex / 8) + (props.currentIndex % 8)) % 2 ===
        0
          ? "amber"
          : "brown"
      }
      className="flex w-18 h-18 border-1 border-black font-bold text-2xl text-center justify-center items-center select-none
              data-[tile-color=amber]:bg-amber-200
              data-[tile-color=brown]:bg-amber-900"
      key={props.currentIndex}
      onClick={() =>
        canMoveHere || props.currentTile.piece
          ? props.onClick(props.currentTile, props.currentIndex)
          : undefined
      }
    >
      {(canMoveHere || props.currentTile.piece) && (
        <div
          data-movable={canMoveHere}
          data-piece-color={props.currentTile.piece?.color}
          data-selected={isSelected && !canMoveHere}
          className="flex justify-center items-center rounded-full hover:cursor-pointer 
            data-movable:bg-red-400 data-movable:size-6
            data-[piece-color=white]:bg-slate-200 data-[piece-color=white]:size-10
            data-[piece-color=black]:bg-slate-800 data-[piece-color=black]:size-10
            data-[selected=true]:bg-red-700"
        >
          {props.currentTile.piece?.type === "dame" && (
            <CrownIcon className="size-5 text-slate-800 fill-yellow-400" />
          )}
        </div>
      )}
    </span>
  );
}

export { BoardTile };

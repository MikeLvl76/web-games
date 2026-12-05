"use client";

import {
  ChevronsLeft,
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
} from "lucide-react";

type Props = {
  text: string;
  onFirst: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onLast: () => void;
};

export default function Pagination(props: Props) {
  return (
    <div className="flex flex-row justify-center items-center py-4 gap-4 bg-slate-200 dark:bg-slate-800">
      <ChevronsLeft
        className="hover:cursor-pointer text-slate-800 dark:text-slate-200"
        onClick={props.onFirst}
      />
      <ChevronLeft
        className="hover:cursor-pointer text-slate-800 dark:text-slate-200"
        onClick={props.onPrevious}
      />
      <span className="text-slate-800 dark:text-slate-200">{props.text}</span>
      <ChevronRight
        className="hover:cursor-pointer text-slate-800 dark:text-slate-200"
        onClick={props.onNext}
      />
      <ChevronsRight
        className="hover:cursor-pointer text-slate-800 dark:text-slate-200"
        onClick={props.onLast}
      />
    </div>
  );
}

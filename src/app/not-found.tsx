import { AlertTriangle } from "lucide-react";

export default function Custom404Page() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 w-full h-full bg-slate-200 dark:bg-slate-800">
      <AlertTriangle className="size-32 text-slate-200 dark:text-slate-800 fill-red-500 dark:fill-red-400" />
      <span className="text-3xl text-slate-500 dark:text-slate-200">404 - Not found</span>
      <span className="text-lg text-slate-800 dark:text-slate-400">Incorrect url or missing page.</span>
    </div>
  );
}

export default function Loading() {
  return (
    <div className="max-w-newspaper mx-auto px-4 py-10 sm:py-14 animate-pulse">
      <div className="h-3.5 w-32 rounded-full bg-slate-200 dark:bg-slate-800 mb-4" />
      <div className="h-10 w-3/4 max-w-xl rounded-2xl bg-slate-200 dark:bg-slate-800 mb-3" />
      <div className="h-5 w-1/2 max-w-md rounded-xl bg-slate-200/80 dark:bg-slate-800/80 mb-8" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden"
          >
            <div className="aspect-[16/10] bg-slate-200 dark:bg-slate-800" />
            <div className="p-5 space-y-2.5">
              <div className="h-4 w-5/6 rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-3 w-full rounded bg-slate-200/70 dark:bg-slate-800/70" />
              <div className="h-3 w-2/3 rounded bg-slate-200/70 dark:bg-slate-800/70" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

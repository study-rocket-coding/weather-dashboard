function ForecastSkeleton() {
  const skeletonItems = [
    "day-1",
    "day-2",
    "day-3",
    "day-4",
    "day-5",
    "day-6",
    "day-7",
  ];

  return (
    <section className="bg-white rounded-4xl shadow-sm ring-1 ring-slate-200/60 overflow-hidden">
      <div className="p-8 pb-4">
        <div className="h-6 w-40 shimmer-base animate-shimmer rounded-full"></div>
      </div>
      <div className="divide-y divide-slate-100 px-4 md:px-8 pb-6">
        <ul className="space-y-0">
          {skeletonItems.map((itemKey) => (
            <li
              key={itemKey}
              className="flex items-start sm:items-center gap-2 py-5 px-3 sm:px-4 rounded-2xl"
            >
              <div className="flex flex-col gap-1 w-24 sm:w-28 flex-shrink-0 pt-2 sm:pt-0">
                <div className="h-5 w-16 shimmer-base animate-shimmer rounded-lg"></div>
                <div className="h-4 w-20 shimmer-secondary animate-shimmer rounded-lg"></div>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-1 flex-1 min-w-0">
                <div className="flex items-center gap-3 sm:gap-4 flex-1 justify-center sm:justify-start min-w-0">
                  <div className="w-12 h-12 md:w-24 md:h-24 shimmer-base animate-shimmer rounded-full flex-shrink-0"></div>
                  <div className="h-5 w-24 shimmer-secondary animate-shimmer rounded-lg"></div>
                </div>

                <div className="flex flex-col min-[425px]:flex-row items-start min-[425px]:items-center gap-3 ml-15 sm:ml-0">
                  <div className="flex items-center gap-2 sm:gap-3 max-w-28 sm:w-28 justify-start sm:justify-end">
                    <div className="h-5 w-6 shimmer-secondary animate-shimmer rounded-lg"></div>
                    <div className="h-4 w-px bg-slate-200"></div>
                    <div className="h-6 w-10 shimmer-base animate-shimmer rounded-lg"></div>
                  </div>

                  <div className="flex items-center gap-1 max-w-24 sm:w-24 justify-end">
                    <div className="w-7 h-7 shimmer-base animate-shimmer rounded-full"></div>
                    <div className="h-5 w-10 shimmer-secondary animate-shimmer rounded-lg"></div>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default ForecastSkeleton;

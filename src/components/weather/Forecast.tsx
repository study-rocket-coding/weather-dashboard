import { weatherIcons } from "@/constants/imagePaths";
import type { DailyForecast } from "@/types/weather";
import { getWeekday, formatShortDate } from "@/utils/date";

interface ForecastProps {
  forecasts: DailyForecast[];
}

function Forecast({ forecasts }: ForecastProps) {
  // 若無預報資料則不渲染
  if (!forecasts.length) return null;

  return (
    <section className="bg-white rounded-4xl shadow-sm ring-1 ring-slate-200/60 overflow-hidden">
      <div className="p-8 pb-4">
        <h3 className="text-base font-bold uppercase tracking-[0.2em] text-sky-600">
          7-Day Forecast
        </h3>
      </div>

      <div className="divide-y divide-slate-100 px-4 md:px-8 pb-6">
        <ul className="space-y-0">
          {forecasts.map((day) => {
            return (
              <li
                key={day.date}
                className="flex items-start sm:items-center gap-2 py-5 px-3 sm:px-4 group hover:bg-slate-50/80 transition-colors rounded-2xl"
              >
                <div className="flex flex-col gap-1 min-w-26 sm:w-28 pt-2 sm:pt-0">
                  <time
                    dateTime={day.date}
                    className="text-xl font-black text-slate-900 leading-none tabular-nums"
                  >
                    {formatShortDate(day.date)}
                  </time>
                  <span className="text-base font-bold text-slate-400">
                    {getWeekday(day.date)}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-1 flex-1">
                  <div className="flex items-center gap-3 sm:gap-4 flex-1 justify-center sm:justify-start">
                    <img
                      src={day.weatherCode.image}
                      alt={day.weatherCode.description}
                      className="w-12 h-12 md:w-24 md:h-24 drop-shadow-md bg-transparent will-change-transform block translate-z-0 backface-hidden"
                    />
                    <span className="flex-1 text-slate-500 font-semibold text-base sm:text-lg">
                      {day.weatherCode.description}
                    </span>
                  </div>

                  <div className="flex flex-col min-[425px]:flex-row items-start min-[425px]:items-center gap-3 ml-15 sm:ml-0">
                    <div className="flex items-center gap-2 sm:gap-3 max-w-28 sm:w-28 justify-start sm:justify-end tabular-nums">
                      <span className="text-base sm:text-lg font-bold text-slate-400">
                        {Math.round(day.minTemp)}°
                      </span>
                      <div className="h-4 w-px bg-slate-200"></div>
                      <span className="text-base sm:text-xl font-black text-slate-900">
                        {Math.round(day.maxTemp)}°C
                      </span>
                    </div>

                    <div className="flex items-center gap-1 max-w-24 sm:w-24 justify-end">
                      <img
                        src={weatherIcons["umbrella"].src}
                        alt="Precipitation probability"
                        className="w-7 h-7"
                      />
                      <span className="text-base sm:text-lg font-bold text-slate-500 tabular-nums">
                        {day.precipitationProbability}%
                      </span>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export default Forecast;

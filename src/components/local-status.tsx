"use client";

import { Cloud, CloudRain, CloudSun, Sun } from "lucide-react";
import { useEffect, useState } from "react";

import { siteConfig } from "@/data/site";

type WeatherState = {
  temperature: number;
  code: number;
};

function formatTime(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: siteConfig.timezone,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

function WeatherIcon({ code }: { code: number }) {
  if (code >= 61) return <CloudRain className="size-3.5" aria-hidden />;
  if (code >= 51 || code === 3) return <Cloud className="size-3.5" aria-hidden />;
  if (code === 1 || code === 2) return <CloudSun className="size-3.5" aria-hidden />;
  return <Sun className="size-3.5" aria-hidden />;
}

export function LocalStatus() {
  const [time, setTime] = useState(() => formatTime(new Date()));
  const [weather, setWeather] = useState<WeatherState | null>(null);

  useEffect(() => {
    const tick = () => setTime(formatTime(new Date()));
    tick();
    const interval = window.setInterval(tick, 30_000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const { latitude, longitude } = siteConfig.coordinates;
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&timezone=${encodeURIComponent(siteConfig.timezone)}`;

    let cancelled = false;

    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        if (cancelled || !data?.current) return;
        setWeather({
          temperature: Math.round(data.current.temperature_2m),
          code: Number(data.current.weather_code ?? 0),
        });
      })
      .catch(() => {
        // Keep the status row usable even if weather fails.
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="flex items-center gap-2 text-sm text-muted-foreground">
      <span className="tabular-nums">{time}</span>
      <span>{siteConfig.location}</span>
      {weather ? (
        <span className="animate-fade-in inline-flex items-center gap-1">
          <WeatherIcon code={weather.code} />
          <span className="tabular-nums">{weather.temperature}°C</span>
        </span>
      ) : null}
    </div>
  );
}

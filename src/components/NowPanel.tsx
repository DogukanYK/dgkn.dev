"use client";

import { useEffect, useState } from "react";
import { useLocale } from "./DictProvider";

/**
 * NowPanel — floating live activity panel.
 * Imported by Now.tsx (section wrapper). All visual styling lives in
 * globals.css under the `.now-panel` scope.
 */
export default function NowPanel() {
  const locale = useLocale();
  const lang: "en" | "tr" = locale === "tr" ? "tr" : "en";
  const [visits, setVisits] = useState(2841);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setVisits((v) => v + Math.floor(Math.random() * 3));
      setTick((t) => t + 1);
    }, 2400);
    return () => window.clearInterval(id);
  }, []);

  const log =
    lang === "en"
      ? [
          { tag: "DEPLOY", t: "arikoy.com.tr", time: "2m" },
          { tag: "COMMIT", t: "ims · invoice export v2", time: "14m" },
          { tag: "REPLY", t: "scope call w/ new client", time: "47m" },
          { tag: "AUDIT", t: "core web vitals · 98", time: "1h" },
        ]
      : [
          { tag: "DEPLOY", t: "arikoy.com.tr", time: "2dk" },
          { tag: "COMMIT", t: "ims · fatura dışa aktarımı v2", time: "14dk" },
          { tag: "YANIT", t: "yeni müşteriyle kapsam görüşmesi", time: "47dk" },
          { tag: "AUDIT", t: "core web vitals · 98", time: "1s" },
        ];

  const t =
    lang === "en"
      ? {
          head: "NOW",
          sub: "Live from the workshop",
          visitsLabel: "VISITS · TODAY · ALL CLIENTS",
          cwvLabel: "CORE WEB VITALS · AVG.",
          feed: "ACTIVITY · LAST HOUR",
        }
      : {
          head: "ŞİMDİ",
          sub: "Atölyeden canlı",
          visitsLabel: "ZİYARET · BUGÜN · TÜM MÜŞTERİLER",
          cwvLabel: "CORE WEB VITALS · ORT.",
          feed: "AKTİVİTE · SON SAAT",
        };

  return (
    <div className="now-panel">
      <div className="now-frame">
        <div className="now-bar">
          <span className="now-bar-dot live" />
          <span className="now-bar-dot" />
          <span className="now-bar-dot" />
          <span className="now-bar-url">
            ~/dgkn.dev <span className="caret">{tick % 2 ? "▍" : " "}</span>
          </span>
        </div>

        <div className="now-body">
          <div className="now-row">
            <div className="now-eb">{t.head}</div>
            <div className="now-sub">{t.sub}</div>
          </div>

          <div className="now-stat-block">
            <div className="now-eb">{t.visitsLabel}</div>
            <div className="now-stat">
              <span className="num-roll">
                {visits.toLocaleString(lang === "tr" ? "tr-TR" : "en-US")}
              </span>
              <span className="now-tick">▲ +{tick}</span>
            </div>
          </div>

          <div className="now-stat-block">
            <div className="now-eb">{t.cwvLabel}</div>
            <div className="now-bars">
              <BarRow label="LCP" pct={92} v="1.1s" />
              <BarRow label="CLS" pct={97} v="0.02" />
              <BarRow label="INP" pct={88} v="96ms" />
            </div>
          </div>

          <div className="now-feed">
            <div className="now-eb">{t.feed}</div>
            <ul>
              {log.map((l, i) => (
                <li
                  key={i}
                  style={{ animationDelay: `${0.8 + i * 0.15}s` }}
                >
                  <span className="feed-tag">{l.tag}</span>
                  <span className="feed-text">{l.t}</span>
                  <span className="feed-time">{l.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="now-chip chip-1">
        <span className="chip-eb">UPTIME · 30d</span>
        <span className="chip-v">
          99.98<span className="chip-pct">%</span>
        </span>
      </div>
      <div className="now-chip chip-2">
        <span className="chip-eb">REPLY</span>
        <span className="chip-v serif">~2h</span>
      </div>
    </div>
  );
}

function BarRow({ label, pct, v }: { label: string; pct: number; v: string }) {
  return (
    <div className="bar-row">
      <span className="bar-label">{label}</span>
      <div className="bar">
        <div className="fill" style={{ width: `${pct}%` }} />
      </div>
      <span className="bar-v">{v}</span>
    </div>
  );
}

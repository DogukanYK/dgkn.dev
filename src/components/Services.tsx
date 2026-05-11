"use client";

import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  animate as fmAnimate,
} from "framer-motion";
import {
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type ReactNode,
  type DragEvent,
} from "react";
import Reveal from "./ui/Reveal";
import {
  Layout,
  Code2,
  Sparkles,
  ShoppingBag,
  Gauge,
  Palette,
} from "lucide-react";
import { useDict, useLocale, useUpper } from "./DictProvider";

const icons: ComponentType<{ className?: string }>[] = [
  Palette,
  Code2,
  ShoppingBag,
  Layout,
  Sparkles,
  Gauge,
];

const tints = [
  { color: "rgba(139,92,246,0.18)", origin: "100% 0%" },
  { color: "rgba(6,182,212,0.14)", origin: "100% 100%" },
  { color: "rgba(255,90,31,0.14)", origin: "0% 0%" },
  { color: "rgba(212,255,0,0.14)", origin: "100% 0%" },
  { color: "rgba(236,72,153,0.14)", origin: "0% 100%" },
  { color: "rgba(59,130,246,0.14)", origin: "100% 100%" },
];

type PickedBg = { bg: string; fg: string } | null;

type VisualProps = {
  accent?: boolean;
  bare?: boolean;
  setBg?: (picked: PickedBg) => void;
};

const visuals: ComponentType<VisualProps>[] = [
  WebDesignVisual,
  FullStackVisual,
  EcommerceVisual,
  InternalToolsVisual,
  AutomationVisual,
  PerformanceVisual,
];

export default function Services() {
  const dict = useDict();
  const upper = useUpper();
  const items = dict.services.items;

  return (
    <section id="services" className="relative section-divider">
      <div className="px-6 lg:px-10 pt-24 md:pt-32 pb-12 md:pb-16">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="flex items-center gap-3 text-eyebrow mb-6">
              <span className="inline-block w-8 h-px bg-muted" />
              {upper(dict.services.eyebrow)}
            </div>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-12 items-end">
            <Reveal>
              <h2 className="font-sans font-bold uppercase leading-[0.92] tracking-[-0.03em] text-[clamp(2.5rem,7vw,5.5rem)]">
                {upper(dict.services.titleLine1)}{" "}
                <span className="font-serif italic font-normal lowercase text-fg-soft">
                  {dict.services.titleItalic}
                </span>{" "}
                {upper(dict.services.titleEnd)}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-fg-soft text-base md:text-lg max-w-md md:justify-self-end">
                {dict.services.sub}
              </p>
            </Reveal>
          </div>
        </div>
      </div>

      {/* All viewports — same sequential frame per capability */}
      {items.map((s, i) => (
        <ServiceFrame
          key={s.title}
          service={{
            ...s,
            Icon: icons[i] || Layout,
            tint: tints[i] || tints[0],
            Visual: visuals[i] || WebDesignVisual,
          }}
          index={i}
          startCta={dict.hero.ctaSecondary}
        />
      ))}
    </section>
  );
}

function ServiceFrame({
  service: s,
  index,
  startCta,
}: {
  service: {
    title: string;
    body: string;
    tag: string;
    Icon: ComponentType<{ className?: string }>;
    tint: { color: string; origin: string };
    Visual: ComponentType<VisualProps>;
  };
  index: number;
  startCta: string;
}) {
  const reverse = index % 2 === 1;
  const number = String(index + 1).padStart(2, "0");
  const Icon = s.Icon;
  const Visual = s.Visual;
  const articleRef = useRef<HTMLElement>(null);

  const [overrideBg, setOverrideBg] = useState<PickedBg>(null);

  const { scrollYProgress } = useScroll({
    target: articleRef,
    offset: ["start end", "end start"],
  });
  const visualYRaw = useTransform(scrollYProgress, [0, 0.5, 1], [80, 0, -80]);
  const numeralYRaw = useTransform(scrollYProgress, [0, 0.5, 1], [-40, 0, 40]);
  const titleYRaw = useTransform(scrollYProgress, [0, 0.5, 1], [40, 0, -40]);
  const visualY = useSpring(visualYRaw, { stiffness: 120, damping: 30, mass: 0.6 });
  const numeralY = useSpring(numeralYRaw, { stiffness: 80, damping: 30, mass: 1 });
  const titleY = useSpring(titleYRaw, { stiffness: 110, damping: 28, mass: 0.5 });

  // When user picks a color in WebDesign, the WHOLE popup background becomes that color.
  // Theme tokens (--fg, --fg-soft, --muted, --line) are overridden inside the wrapper
  // so all child text adapts to the picked color's contrast partner.
  const wrapperStyle: React.CSSProperties = overrideBg
    ? ({
        backgroundImage: "none",
        backgroundColor: overrideBg.bg,
        "--fg": overrideBg.fg,
        "--fg-soft": overrideBg.fg,
        "--muted": `color-mix(in srgb, ${overrideBg.fg} 65%, transparent)`,
        "--line": `color-mix(in srgb, ${overrideBg.fg} 25%, transparent)`,
        border: `1px solid color-mix(in srgb, ${overrideBg.fg} 20%, transparent)`,
      } as React.CSSProperties)
    : {
        backgroundImage: `radial-gradient(circle at ${s.tint.origin}, ${s.tint.color}, transparent 60%)`,
        backgroundColor: "var(--card)",
        border: "1px solid var(--line)",
      };

  return (
    <article
      ref={articleRef}
      className="relative min-h-screen flex items-center border-t border-line px-6 lg:px-12 py-20 overflow-hidden"
    >
      <motion.span
        aria-hidden
        style={{ y: numeralY }}
        className={`absolute font-serif italic select-none pointer-events-none leading-[0.85] text-fg whitespace-nowrap ${
          reverse
            ? "right-[-3vw] top-1/2 -translate-y-1/2"
            : "left-[-3vw] top-1/2 -translate-y-1/2"
        }`}
      >
        <span className="text-[clamp(18rem,40vw,40rem)] opacity-[0.035]">
          {number}
        </span>
      </motion.span>

      <div className="relative z-10 max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <motion.div
          style={{ y: titleY }}
          className={`lg:col-span-5 space-y-7 ${
            reverse ? "lg:order-2 lg:pl-8" : "lg:order-1 lg:pr-8"
          }`}
        >
          <div className="flex items-center gap-4 text-eyebrow">
            <span className="font-display not-italic text-fg text-3xl leading-none">
              {number}
            </span>
            <span className="w-8 h-px bg-muted" />
            <span aria-hidden className="opacity-70">
              <Icon className="w-5 h-5" />
            </span>
          </div>
          <h3 className="font-serif italic font-normal lowercase tracking-[-0.02em] leading-[0.98] text-[clamp(2.5rem,5.5vw,4.5rem)] text-fg">
            {s.title}
          </h3>
          <p className="text-fg-soft text-lg md:text-xl leading-relaxed max-w-md">
            {s.body}
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 link-underline text-fg pt-2"
          >
            {startCta} <span aria-hidden>→</span>
          </a>
        </motion.div>

        <motion.div
          style={{ y: visualY }}
          className={`lg:col-span-7 ${
            reverse ? "lg:order-1" : "lg:order-2"
          } group`}
        >
          <div
            className="relative aspect-[5/4] lg:aspect-[7/5] rounded-2xl overflow-hidden flex items-center justify-center p-8 lg:p-12 grain transition-[background-color,background-image] duration-700 ease-out"
            style={wrapperStyle}
          >
            <div className="w-full max-w-md lg:max-w-xl">
              <Visual
                accent
                bare
                setBg={index === 0 ? setOverrideBg : undefined}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </article>
  );
}

/* ─────────────────────────────────────────────────────────
   Visual wrapper — fills its parent (the popup card itself)
   ───────────────────────────────────────────────────────── */
function VisualShell({ children }: { bare?: boolean; children: ReactNode }) {
  return <div className="w-full">{children}</div>;
}

/* ═════════════════════════════════════════════════════════
   01 · WEB DESIGN — Color picker tints whole popup + text styles
   ═════════════════════════════════════════════════════════ */
function WebDesignVisual({ accent, bare, setBg }: VisualProps) {
  const swatches = [
    { name: "lime",   display: "var(--accent)", bg: "#d4ff00", fg: "#0d0e10" },
    { name: "warm",   display: "var(--warm)",   bg: "#ff5a1f", fg: "#ffffff" },
    { name: "violet", display: "var(--violet)", bg: "#8b5cf6", fg: "#ffffff" },
    { name: "ivory",  display: "var(--fg)",     bg: "#fafaf7", fg: "#0d0e10" },
    { name: "stone",  display: "var(--muted)",  bg: "#5a5a5e", fg: "#ffffff" },
  ];
  type Style = "bold" | "italic" | "underline" | "mono";
  const [picked, setPicked] = useState<string | null>(null);
  const [styles, setStyles] = useState<Set<Style>>(() => new Set());

  const pickColor = (name: string, bg: string, fg: string) => {
    if (picked === name) {
      setPicked(null);
      setBg?.(null);
    } else {
      setPicked(name);
      setBg?.({ bg, fg });
    }
  };
  const toggleStyle = (s: Style) => {
    setStyles((prev) => {
      const next = new Set(prev);
      if (next.has(s)) next.delete(s);
      else next.add(s);
      return next;
    });
  };

  const aaClass = [
    styles.has("bold") && "font-bold",
    styles.has("italic") && "italic",
    styles.has("underline") && "underline decoration-2 underline-offset-4",
    styles.has("mono") && "font-mono",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <VisualShell bare={bare}>
      <div className="flex items-center justify-between mb-4">
        <span className="font-mono text-[9px] md:text-[10px] tracking-[0.22em] text-muted">
          BRAND · TYPE
        </span>
        <span className="font-mono text-[9px] md:text-[10px] text-muted">
          {picked ? picked.toUpperCase() : "v.01"}
        </span>
      </div>

      <div
        className={`flex items-baseline gap-4 md:gap-6 ${
          accent ? "text-6xl md:text-8xl lg:text-9xl" : "text-3xl md:text-4xl"
        } leading-none mb-5 md:mb-6 text-fg ${aaClass}`}
      >
        <span className={styles.has("italic") ? "" : "font-serif italic"}>
          Aa
        </span>
        <span className={styles.has("italic") ? "" : "font-sans font-bold"}>
          Aa
        </span>
        <span className="font-mono text-fg-soft text-[0.55em]">Aa</span>
      </div>

      {/* Color swatches */}
      <div className="flex items-center gap-2.5 mb-4">
        {swatches.map((s) => {
          const isPicked = picked === s.name;
          return (
            <motion.button
              key={s.name}
              type="button"
              onClick={() => pickColor(s.name, s.bg, s.fg)}
              aria-label={`Pick ${s.name}`}
              aria-pressed={isPicked}
              whileTap={{ scale: 0.85 }}
              animate={{ scale: isPicked ? 1.18 : 1 }}
              transition={{ type: "spring", stiffness: 320, damping: 18 }}
              className={`rounded-full border transition-shadow ${
                isPicked
                  ? "ring-2 ring-fg ring-offset-2 ring-offset-card border-fg shadow-lg"
                  : "border-line"
              }`}
              style={{
                background: s.display,
                width: accent ? "26px" : "14px",
                height: accent ? "26px" : "14px",
              }}
            />
          );
        })}
      </div>

      {/* Type style options — bold / italic / underline / mono */}
      <div className="flex flex-wrap items-center gap-2">
        {([
          { id: "bold" as Style,      label: "BOLD",      cls: "font-bold" },
          { id: "italic" as Style,    label: "Italic",    cls: "italic font-serif" },
          { id: "underline" as Style, label: "Underline", cls: "underline decoration-2 underline-offset-2" },
          { id: "mono" as Style,      label: "Mono",      cls: "font-mono" },
        ]).map((o) => {
          const on = styles.has(o.id);
          return (
            <button
              key={o.id}
              type="button"
              onClick={() => toggleStyle(o.id)}
              aria-pressed={on}
              className={`text-[10px] md:text-[11px] rounded-md px-2.5 py-1 border transition-all ${o.cls} ${
                on
                  ? "bg-fg text-bg border-fg"
                  : "border-line text-fg-soft hover:border-fg hover:text-fg"
              }`}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </VisualShell>
  );
}

/* ═════════════════════════════════════════════════════════
   02 · TURNKEY SOFTWARE — Anahtar Teslim project roadmap
   Customer clicks to advance through 4 stages — feels like
   a project plan, not a terminal. No code, no jargon.
   ═════════════════════════════════════════════════════════ */
function FullStackVisual({ bare }: VisualProps) {
  const locale = useLocale();
  const T = locale === "tr"
    ? {
        eyebrow: "ANAHTAR TESLİM",
        progress: "İLERLEME",
        steps: [
          { title: "Dinle & planla",  detail: "Hedeflerinizi anlıyorum." },
          { title: "Tasarla",          detail: "Görsel onayınızı alıyorum." },
          { title: "Kur",              detail: "Sistemi inşa ediyorum." },
          { title: "Teslim et",        detail: "Anahtarı size veriyorum." },
        ],
        cta: "Sonraki aşama",
        done: "Teslim edildi ✓",
      }
    : {
        eyebrow: "TURNKEY",
        progress: "PROGRESS",
        steps: [
          { title: "Listen & plan",  detail: "Understand your goals." },
          { title: "Visualise",      detail: "You sign off the design." },
          { title: "Build",          detail: "I build the system." },
          { title: "Hand over",      detail: "Ready-to-use product, yours." },
        ],
        cta: "Next stage",
        done: "Delivered ✓",
      };

  const [stage, setStage] = useState(0);
  const isComplete = stage >= T.steps.length;
  const advance = () => {
    if (isComplete) {
      setStage(0);
    } else {
      setStage((s) => s + 1);
    }
  };

  const progressPct = Math.min(100, (stage / T.steps.length) * 100);

  return (
    <VisualShell bare={bare}>
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between text-[10px] md:text-[11px] font-mono">
          <span className="tracking-[0.22em] text-muted">{T.eyebrow}</span>
          <span className="text-fg-soft tabular-nums">
            {Math.round(progressPct)}%
          </span>
        </div>

        {/* Progress bar */}
        <div className="relative h-1 rounded-full bg-line/60 overflow-hidden">
          <motion.div
            className="absolute inset-y-0 left-0 bg-accent rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: `${progressPct}%` }}
            transition={{ type: "spring", stiffness: 180, damping: 26 }}
          />
        </div>

        {/* Stage list */}
        <div className="space-y-2.5">
          {T.steps.map((step, i) => {
            const isDone = i < stage;
            const isActive = i === stage && !isComplete;
            return (
              <motion.div
                key={step.title}
                animate={{
                  opacity: isDone || isActive ? 1 : 0.45,
                }}
                transition={{ duration: 0.4 }}
                className="flex items-baseline gap-3 md:gap-4"
              >
                <span
                  className={`font-mono text-[10px] md:text-[11px] w-6 tabular-nums ${
                    isDone ? "text-accent" : "text-muted"
                  }`}
                >
                  {isDone ? "✓" : isActive ? "●" : String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex-1 min-w-0">
                  <div
                    className={`font-serif italic text-base md:text-lg leading-tight ${
                      isDone ? "text-fg-soft" : "text-fg"
                    }`}
                  >
                    {step.title}
                  </div>
                  <div className="text-[10px] md:text-[11px] text-muted mt-0.5">
                    {step.detail}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Advance button */}
        <button
          type="button"
          onClick={advance}
          className="inline-flex items-center gap-2 text-[11px] md:text-[12px] font-mono tracking-wider rounded-full px-4 py-2 border border-fg text-fg hover:bg-fg hover:text-bg transition-colors"
        >
          {isComplete ? T.done : `${T.cta} →`}
        </button>
      </div>
    </VisualShell>
  );
}

/* ═════════════════════════════════════════════════════════
   03 · E-COMMERCE — Live dashboard, click to add an order
   ═════════════════════════════════════════════════════════ */
type Order = { id: number; sku: string; price: number };

function EcommerceVisual({ accent, bare }: VisualProps) {
  const locale = useLocale();
  const T = locale === "tr"
    ? {
        eyebrow: "MAĞAZA · SATIŞLAR",
        live: "CANLI",
        weekly: "↑ +12.4% bu hafta",
        cta: "tıkla → sipariş ekle",
      }
    : {
        eyebrow: "STORE · SALES",
        live: "LIVE",
        weekly: "↑ +12.4% this week",
        cta: "click → add order",
      };

  const [orders, setOrders] = useState<Order[]>([
    { id: 1, sku: "SRN-014", price: 189 },
    { id: 2, sku: "EVN-007", price: 249 },
  ]);
  const [pulseId, setPulseId] = useState<number | null>(null);

  const revenueMV = useMotionValue(47283);
  const revenueDisplay = useTransform(revenueMV, (v) =>
    `₺${Math.round(v).toLocaleString("tr-TR")}`,
  );

  const addOrder = () => {
    const skus = ["SRN-014", "EVN-007", "MNV-021", "SRN-019", "EVN-018"];
    const sku = skus[Math.floor(Math.random() * skus.length)];
    const price = Math.floor(Math.random() * 400) + 89;
    const id = Date.now();
    setOrders((prev) => [{ id, sku, price }, ...prev].slice(0, 3));
    fmAnimate(revenueMV, revenueMV.get() + price, {
      duration: 0.9,
      ease: [0.25, 0.46, 0.45, 0.94],
    });
    setPulseId(id);
    window.setTimeout(() => setPulseId(null), 800);
  };

  useEffect(() => {
    const id = window.setInterval(() => {
      const tick = Math.floor(Math.random() * 80) + 5;
      fmAnimate(revenueMV, revenueMV.get() + tick, {
        duration: 1.2,
        ease: "easeOut",
      });
      if (Math.random() < 0.45) addOrder();
    }, 2400);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <VisualShell bare={bare}>
      <button type="button" onClick={addOrder} className="w-full text-left">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] md:text-[10px] tracking-[0.22em] text-muted">
              {T.eyebrow}
            </span>
            <span className="text-[9px] md:text-[10px] font-mono flex items-center gap-1 text-warm">
              <span className="w-1 h-1 rounded-full bg-warm animate-pulse" />
              {T.live}
            </span>
          </div>

          <motion.div
            className={`font-serif italic ${
              accent ? "text-4xl md:text-5xl lg:text-6xl" : "text-2xl md:text-3xl"
            } text-fg leading-none transition-colors ${
              pulseId ? "text-warm" : ""
            }`}
            style={{ fontFeatureSettings: '"tnum"' }}
          >
            <motion.span>{revenueDisplay}</motion.span>
          </motion.div>

          <div className={`flex items-end gap-1 ${accent ? "h-12 md:h-14" : "h-6 md:h-7"}`}>
            {[40, 55, 65, 50, 75, 68, 92].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-sm origin-bottom"
                style={{
                  height: `${h}%`,
                  background:
                    i === 6
                      ? "var(--warm)"
                      : "color-mix(in srgb, var(--fg) 25%, transparent)",
                }}
              />
            ))}
          </div>

          <div className="space-y-1 min-h-[28px]">
            {orders.map((o) => (
              <div
                key={o.id}
                className={`flex justify-between font-mono ${
                  accent ? "text-[11px] md:text-[12px]" : "text-[9px] md:text-[10px]"
                } ${
                  pulseId === o.id ? "slide-in-left text-warm" : "text-fg-soft"
                }`}
              >
                <span>+ {o.sku}</span>
                <span>₺{o.price}</span>
              </div>
            ))}
          </div>

          <div className="flex justify-between text-[9px] md:text-[10px] font-mono text-muted pt-1">
            <span>{T.weekly}</span>
            <span className="opacity-60">{T.cta}</span>
          </div>
        </div>
      </button>
    </VisualShell>
  );
}

/* ═════════════════════════════════════════════════════════
   04 · INTERNAL TOOLS — Drag and drop with live previews
   ═════════════════════════════════════════════════════════ */
type WidgetId = "stock" | "chart" | "stats" | "feed";

const WIDGET_LABELS: Record<"tr" | "en", Record<WidgetId, string>> = {
  tr: { stock: "Stok",  chart: "Grafik", stats: "Sayaç",   feed: "Aktivite" },
  en: { stock: "Stock", chart: "Chart",  stats: "Counter", feed: "Activity" },
};
const WIDGET_GLYPHS: Record<WidgetId, string> = {
  stock: "▦",
  chart: "▤",
  stats: "◐",
  feed: "≡",
};

function InternalToolsVisual({ accent, bare }: VisualProps) {
  const locale = useLocale();
  const labels = WIDGET_LABELS[locale === "tr" ? "tr" : "en"];
  const T = locale === "tr"
    ? {
        eyebrow: "SENİN PANELİN",
        emptyHint: "modüllerden buraya sürükle",
        dropHint: "→ bırak",
        used: "·kullanılıyor",
        footer: "sürükle · bırak · paneli kur",
      }
    : {
        eyebrow: "YOUR PANEL",
        emptyHint: "drag a module here",
        dropHint: "→ drop",
        used: "·used",
        footer: "drag · drop · build your panel",
      };

  const widgets = (Object.keys(labels) as WidgetId[]).map((id) => ({
    id,
    label: labels[id],
    glyph: WIDGET_GLYPHS[id],
  }));

  const [active, setActive] = useState<WidgetId[]>(["chart"]);
  const [dragOver, setDragOver] = useState(false);
  const [draggingId, setDraggingId] = useState<WidgetId | null>(null);

  const onDragStart = (e: DragEvent<HTMLButtonElement>, id: WidgetId) => {
    e.dataTransfer.setData("text/plain", id);
    e.dataTransfer.effectAllowed = "copy";
    setDraggingId(id);
  };
  const onDragEnd = () => setDraggingId(null);

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(false);
    const id = e.dataTransfer.getData("text/plain") as WidgetId;
    if (!id) return;
    setActive((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };
  const remove = (id: WidgetId) => {
    setActive((prev) => prev.filter((x) => x !== id));
  };

  return (
    <VisualShell bare={bare}>
      <div className="space-y-3">
        <div className="flex items-center justify-between text-[9px] md:text-[10px] font-mono">
          <span className="tracking-[0.22em] text-muted">{T.eyebrow}</span>
          <span className="text-fg-soft tabular-nums">
            {active.length} / {widgets.length}
          </span>
        </div>

        {/* Drop zone with live previews */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={onDrop}
          className={`relative rounded-md border border-dashed p-2 md:p-3 transition-all ${
            dragOver ? "border-accent bg-accent/5" : "border-line/80 bg-bg/40"
          } ${accent ? "min-h-[150px]" : "min-h-[80px]"}`}
        >
          {active.length === 0 ? (
            <div className="text-center text-[10px] text-muted py-8 font-mono">
              {dragOver ? T.dropHint : T.emptyHint}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              {active.map((id) => {
                const def = widgets.find((w) => w.id === id)!;
                return (
                  <LiveWidget
                    key={id}
                    def={def}
                    onRemove={() => remove(id)}
                    accent={accent}
                  />
                );
              })}
            </div>
          )}
          {dragOver && (
            <div
              className="pointer-events-none absolute inset-0 rounded-md border-2 border-accent"
              style={{ background: "rgba(212,255,0,0.05)" }}
            />
          )}
        </div>

        {/* Draggable palette */}
        <div className="flex flex-wrap gap-2">
          {widgets.map((w) => {
            const isActive = active.includes(w.id);
            return (
              <button
                key={w.id}
                type="button"
                draggable
                onDragStart={(e) => onDragStart(e, w.id)}
                onDragEnd={onDragEnd}
                onClick={() => {
                  if (!isActive) setActive((prev) => [...prev, w.id]);
                }}
                aria-grabbed={draggingId === w.id}
                className={`text-[10px] md:text-[11px] font-mono rounded-md px-2.5 py-1.5 border cursor-grab active:cursor-grabbing transition-all flex items-center gap-1.5 ${
                  isActive
                    ? "border-line text-muted opacity-50"
                    : "border-line text-fg-soft hover:border-fg hover:text-fg"
                } ${draggingId === w.id ? "opacity-30 scale-95" : ""}`}
              >
                <span className="text-accent">{w.glyph}</span>
                <span>{w.label}</span>
                {isActive && <span className="opacity-60">{T.used}</span>}
              </button>
            );
          })}
        </div>

        <div className="text-[9px] md:text-[10px] font-mono text-muted opacity-70">
          {T.footer}
        </div>
      </div>
    </VisualShell>
  );
}

function LiveWidget({
  def,
  onRemove,
  accent,
}: {
  def: { id: WidgetId; label: string; glyph: string };
  onRemove: () => void;
  accent?: boolean;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="relative rounded-md p-2 md:p-2.5 group/w"
      style={{
        background: "color-mix(in srgb, var(--fg) 8%, transparent)",
      }}
    >
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${def.label}`}
        className="absolute top-1 right-1 w-4 h-4 rounded-full text-muted hover:text-warm hover:bg-warm/10 text-[10px] leading-none flex items-center justify-center opacity-0 group-hover/w:opacity-100 transition-opacity"
      >
        ×
      </button>
      <div className="flex items-center gap-1.5 text-[9px] md:text-[10px] font-mono text-muted mb-1.5">
        <span className="text-accent">{def.glyph}</span>
        <span>{def.label}</span>
      </div>
      <WidgetPreview id={def.id} accent={accent} />
    </motion.div>
  );
}

function WidgetPreview({ id, accent }: { id: WidgetId; accent?: boolean }) {
  if (id === "stock") {
    return (
      <div className="space-y-1 font-mono text-[9px] md:text-[10px]">
        {[
          { sku: "SRN-014", q: 248, ok: true },
          { sku: "EVN-007", q: 12, ok: false },
        ].map((r) => (
          <div key={r.sku} className="flex justify-between">
            <span className="text-fg-soft">{r.sku}</span>
            <span className={r.ok ? "text-accent" : "text-warm"}>{r.q}</span>
          </div>
        ))}
      </div>
    );
  }
  if (id === "chart") {
    return <MiniLiveChart accent={accent} />;
  }
  if (id === "stats") {
    return <MiniLiveCounter accent={accent} />;
  }
  // feed
  return <MiniLiveFeed accent={accent} />;
}

function MiniLiveChart({ accent }: { accent?: boolean }) {
  const [bars, setBars] = useState([45, 62, 50, 78, 65]);
  useEffect(() => {
    const id = window.setInterval(() => {
      setBars((prev) =>
        prev.map((v) => Math.max(20, Math.min(95, v + (Math.random() * 30 - 15)))),
      );
    }, 1200);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div className={`flex items-end gap-0.5 ${accent ? "h-9" : "h-6"}`}>
      {bars.map((h, i) => (
        <motion.div
          key={i}
          animate={{ height: `${h}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 18 }}
          className="flex-1 rounded-sm bg-accent"
        />
      ))}
    </div>
  );
}

function MiniLiveCounter({ accent }: { accent?: boolean }) {
  const v = useMotionValue(1284);
  const display = useTransform(v, (n) => Math.round(n).toLocaleString("tr-TR"));
  useEffect(() => {
    const id = window.setInterval(() => {
      fmAnimate(v, v.get() + Math.floor(Math.random() * 12) + 1, {
        duration: 0.8,
      });
    }, 1100);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <motion.div
      className={`font-display text-fg leading-none ${accent ? "text-2xl" : "text-base"}`}
      style={{ fontFeatureSettings: '"tnum"' }}
    >
      <motion.span>{display}</motion.span>
    </motion.div>
  );
}

function MiniLiveFeed({ accent }: { accent?: boolean }) {
  const messages = [
    "+ order #482",
    "stock low: EVN-007",
    "user signed in",
    "new brief: Arıköy",
    "deploy ok #248",
  ];
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = window.setInterval(
      () => setIdx((i) => (i + 1) % messages.length),
      1400,
    );
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className={`font-mono ${accent ? "text-[10px] md:text-[11px]" : "text-[9px]"}`}>
      <motion.div
        key={idx}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-fg-soft"
      >
        · {messages[idx]}
      </motion.div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════
   05 · AUTOMATION & AI — Multiple parallel chats with colors
   ═════════════════════════════════════════════════════════ */
type Phase = "idle" | "thinking" | "done";
type Thread = {
  id: number;
  taskId: string;
  prompt: string;
  result: string;
  color: string;
  startedAt: number;
  phase: Phase;
};

const AUTOMATION_TASKS_BY_LOCALE: Record<
  "tr" | "en",
  {
    id: string;
    cta: string;
    result: string;
    color: string;
    fg: string;
  }[]
> = {
  tr: [
    {
      id: "report",
      cta: "Günlük rapor üret",
      result: "✓ Pipeline kuruldu. Rapor 09:00’da inbox’a düşecek.",
      color: "var(--accent)",
      fg: "var(--bg)",
    },
    {
      id: "price",
      cta: "Fiyatları izle",
      result: "✓ 4 kaynak izlemede: TY · HB · Amazon · A101.",
      color: "var(--warm)",
      fg: "#fff",
    },
    {
      id: "summary",
      cta: "Siparişleri özetle",
      result: "✓ 12 sipariş · ₺3.247 ort. · Slack’e gönderildi.",
      color: "var(--violet)",
      fg: "#fff",
    },
  ],
  en: [
    {
      id: "report",
      cta: "Generate daily report",
      result: "✓ Pipeline set. Lands in inbox at 09:00.",
      color: "var(--accent)",
      fg: "var(--bg)",
    },
    {
      id: "price",
      cta: "Track competitor prices",
      result: "✓ Watching 4 sources: TY · HB · Amazon · A101.",
      color: "var(--warm)",
      fg: "#fff",
    },
    {
      id: "summary",
      cta: "Summarize orders",
      result: "✓ 12 orders · ₺3,247 avg · sent to Slack.",
      color: "var(--violet)",
      fg: "#fff",
    },
  ],
};

function AutomationVisual({ accent, bare }: VisualProps) {
  const locale = useLocale();
  const tasks = AUTOMATION_TASKS_BY_LOCALE[locale === "tr" ? "tr" : "en"];
  const T = locale === "tr"
    ? {
        eyebrow: "PARALEL GÖREVLER",
        active: "aktif",
        idle: "claude · scraper · n8n · webhooks — birden fazla görev seç",
      }
    : {
        eyebrow: "PARALLEL TASKS",
        active: "active",
        idle: "claude · scraper · n8n · webhooks — pick multiple tasks",
      };

  const [threads, setThreads] = useState<Thread[]>([]);
  const tIdRef = useRef(0);

  const run = (taskId: string) => {
    const task = tasks.find((t) => t.id === taskId);
    if (!task) return;
    tIdRef.current += 1;
    const id = tIdRef.current;
    const newThread: Thread = {
      id,
      taskId,
      prompt: task.cta,
      result: task.result,
      color: task.color,
      startedAt: Date.now(),
      phase: "thinking",
    };
    setThreads((prev) => [...prev, newThread].slice(-3));
    // After 1.2s → done
    window.setTimeout(() => {
      setThreads((prev) =>
        prev.map((t) => (t.id === id ? { ...t, phase: "done" } : t)),
      );
    }, 1200 + Math.random() * 600);
    // After 5s → remove
    window.setTimeout(() => {
      setThreads((prev) => prev.filter((t) => t.id !== id));
    }, 5500);
  };

  return (
    <VisualShell bare={bare}>
      <div className="space-y-3">
        <div className="flex items-center justify-between text-[9px] md:text-[10px] font-mono">
          <span className="tracking-[0.22em] text-muted">{T.eyebrow}</span>
          <span className="text-fg-soft tabular-nums">
            {threads.length} {T.active}
          </span>
        </div>

        {/* Parallel thread lanes */}
        <div className={`space-y-2 ${accent ? "min-h-[160px]" : "min-h-[80px]"}`}>
          {threads.length === 0 ? (
            <div className="text-[10px] font-mono text-muted opacity-60 py-3">
              {T.idle}
            </div>
          ) : (
            threads.map((t) => <ThreadLane key={t.id} thread={t} accent={accent} />)
          )}
        </div>

        {/* Prompt buttons — clickable in parallel, color-coded */}
        <div className="flex flex-wrap gap-2 pt-1">
          {tasks.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => run(t.id)}
              className="group/p relative font-mono text-[10px] md:text-[11px] rounded-full px-3 py-1.5 border-2 transition-all hover:scale-105"
              style={{
                borderColor: t.color,
                color: t.color,
              }}
            >
              <span
                className="absolute inset-0 rounded-full opacity-0 group-hover/p:opacity-100 transition-opacity"
                style={{ background: t.color }}
              />
              <span
                className="relative transition-colors group-hover/p:text-[var(--bg)]"
                style={{ color: "inherit" }}
              >
                + {t.cta}
              </span>
            </button>
          ))}
        </div>
      </div>
    </VisualShell>
  );
}

function ThreadLane({ thread, accent }: { thread: Thread; accent?: boolean }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ type: "spring", stiffness: 220, damping: 24 }}
      className="rounded-lg p-2 md:p-2.5"
      style={{
        background: `color-mix(in srgb, ${thread.color} 8%, transparent)`,
        border: `1px solid color-mix(in srgb, ${thread.color} 35%, transparent)`,
      }}
    >
      <div className="flex items-start gap-2">
        {/* Color dot indicator */}
        <span
          className="mt-1 w-2 h-2 rounded-full flex-shrink-0"
          style={{
            background: thread.color,
            boxShadow: `0 0 8px ${thread.color}`,
          }}
        />
        <div className="flex-1 min-w-0 space-y-1">
          {/* User prompt */}
          <div
            className={`inline-block rounded-md px-2 py-1 font-mono ${
              accent ? "text-[10px] md:text-[11px]" : "text-[9px]"
            }`}
            style={{
              background: thread.color,
              color: thread.taskId === "report" ? "var(--bg)" : "#fff",
            }}
          >
            {thread.prompt}
          </div>
          {/* AI response */}
          <div className="block">
            {thread.phase === "thinking" ? (
              <div
                className="inline-flex items-center gap-1 rounded-md px-2 py-1.5"
                style={{
                  background: "color-mix(in srgb, var(--fg) 10%, transparent)",
                }}
              >
                <span
                  className="chip-dot inline-block w-1 h-1 rounded-full bg-fg-soft"
                  style={{ animationDelay: "0s" }}
                />
                <span
                  className="chip-dot inline-block w-1 h-1 rounded-full bg-fg-soft"
                  style={{ animationDelay: "0.2s" }}
                />
                <span
                  className="chip-dot inline-block w-1 h-1 rounded-full bg-fg-soft"
                  style={{ animationDelay: "0.4s" }}
                />
              </div>
            ) : (
              <div
                className={`rounded-md px-2 py-1 font-mono text-fg ${
                  accent ? "text-[10px] md:text-[11px]" : "text-[9px]"
                }`}
                style={{
                  background: "color-mix(in srgb, var(--fg) 8%, transparent)",
                }}
              >
                {thread.result}
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ═════════════════════════════════════════════════════════
   06 · PERFORMANCE — BOOST: rocket flies through smooth bg transitions
   ═════════════════════════════════════════════════════════ */
const ROCKET_STAGES = [
  {
    label: "EARTH · TAKEOFF",
    bg: "linear-gradient(180deg, #67b8e2 0%, #a4d870 90%, #5a8a3a 100%)",
    starCount: 0,
    planet: null as PlanetCfg | null,
    stat: "LCP 0.8s · CLS 0.00",
  },
  {
    label: "MOON · 384,400 km",
    bg: "linear-gradient(180deg, #06061a 0%, #15152e 100%)",
    starCount: 18,
    planet: { x: 78, y: 22, size: 30, color: "#d8d4c3" } as PlanetCfg,
    stat: "INP 42ms · TTFB 80ms",
  },
  {
    label: "MARS · 225M km",
    bg: "linear-gradient(180deg, #1a0608 0%, #3a0f10 60%, #8c2818 100%)",
    starCount: 12,
    planet: { x: 75, y: 28, size: 38, color: "#c44a1c" } as PlanetCfg,
    stat: "100% Lighthouse",
  },
  {
    label: "SATURN · 1.4B km",
    bg: "linear-gradient(180deg, #03031a 0%, #0a0628 70%, #2a1a0f 100%)",
    starCount: 28,
    planet: { x: 76, y: 24, size: 42, color: "#d4a05a", ring: true } as PlanetCfg,
    stat: "edge · 0ms cold",
  },
  {
    label: "VOYAGER · 24B km",
    bg: "linear-gradient(180deg, #000005 0%, #050018 100%)",
    starCount: 50,
    planet: null as PlanetCfg | null,
    stat: "∞ · infinite speed",
  },
];
type PlanetCfg = {
  x: number;
  y: number;
  size: number;
  color: string;
  ring?: boolean;
};

function PerformanceVisual({ accent, bare }: VisualProps) {
  const [stage, setStage] = useState(0);
  const [launching, setLaunching] = useState(false);

  // While launching, target stage is the next one — bg transitions to it.
  const targetStage = launching ? (stage + 1) % ROCKET_STAGES.length : stage;
  const cur = ROCKET_STAGES[stage];
  const tgt = ROCKET_STAGES[targetStage];

  const next = () => {
    if (launching) return;
    setLaunching(true);
    // Capture the next stage NOW — don't rely on `targetStage` from closure
    // because that's derived from `launching` which was false during this render.
    const nextStage = (stage + 1) % ROCKET_STAGES.length;
    window.setTimeout(() => {
      setStage(nextStage);
      setLaunching(false);
    }, 1400);
  };

  const isLast = stage === ROCKET_STAGES.length - 1;
  const cta = launching ? "BOOSTING…" : isLast ? "RESET ↺" : "BOOST →";

  return (
    <VisualShell bare={bare}>
      <div
        className={`relative overflow-hidden rounded-xl ${
          accent ? "h-[260px] md:h-[320px]" : "h-[140px]"
        }`}
        style={{
          border: "1px solid color-mix(in srgb, var(--fg) 10%, transparent)",
        }}
      >
        {/* Two-layer cross-fade for smooth bg transition */}
        <div
          className="absolute inset-0"
          style={{ background: cur.bg, transition: "opacity 1.2s ease-out" }}
        />
        <motion.div
          className="absolute inset-0"
          style={{ background: tgt.bg }}
          animate={{ opacity: launching ? 1 : 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />

        {/* Stars (for the visible end-state stage) */}
        <StarField count={launching ? tgt.starCount : cur.starCount} />

        {/* Planet (visible based on whichever stage owns it) */}
        <AnimatePlanet planet={launching ? tgt.planet : cur.planet} />

        {/* Ground (only on stage 0 + only if not launching from it) */}
        {stage === 0 && !launching && (
          <div className="absolute bottom-0 left-0 right-0 h-2.5 bg-[color-mix(in_srgb,#3a5a1a_70%,#000)]" />
        )}

        {/* Rocket — anticipation, thrust, hover, settle */}
        <motion.div
          className="absolute left-1/2"
          style={{
            bottom: stage === 0 ? "10px" : "50%",
            x: "-50%",
          }}
          animate={
            launching
              ? {
                  y: ["0%", "8%", "-280%", "-280%", "0%"],
                  rotate: [0, 0, -8, -8, 0],
                  scale: [1, 0.96, 1.08, 1.08, 1],
                }
              : { y: stage === 0 ? "0%" : "50%", rotate: 0, scale: 1 }
          }
          transition={
            launching
              ? {
                  y: {
                    duration: 1.4,
                    times: [0, 0.12, 0.55, 0.7, 1],
                    ease: ["easeIn", "easeIn", "linear", "easeOut"],
                  },
                  rotate: { duration: 1.4, times: [0, 0.12, 0.55, 0.7, 1] },
                  scale: { duration: 1.4, times: [0, 0.12, 0.55, 0.7, 1] },
                }
              : { type: "spring", stiffness: 130, damping: 18, mass: 0.5 }
          }
        >
          <Rocket flame={launching || stage > 0} thrust={launching} accent={accent} />
        </motion.div>

        {/* Vapor trail */}
        {launching && (
          <motion.div
            className="absolute left-1/2 -translate-x-1/2 bottom-0"
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ opacity: [0, 0.8, 0], scaleY: [0, 1, 1.6] }}
            transition={{ duration: 1.4, times: [0, 0.4, 1] }}
          >
            <div
              className="w-1.5 h-32 origin-bottom"
              style={{
                background:
                  "linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.5) 30%, rgba(255,90,31,0.7) 70%, rgba(255,230,0,0.9) 100%)",
                filter: "blur(2px)",
              }}
            />
          </motion.div>
        )}

        {/* Top label — animates during launch to show NEXT label */}
        <div className="absolute top-3 left-3 font-mono text-[9px] md:text-[10px] tracking-[0.18em] text-white">
          <motion.span
            key={launching ? `target-${targetStage}` : `stage-${stage}`}
            initial={{ opacity: 0, y: -3 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: launching ? 0.5 : 0, duration: 0.4 }}
          >
            {launching ? tgt.label : cur.label}
          </motion.span>
        </div>

        <div className="absolute top-3 right-3 font-mono text-[8px] md:text-[9px] text-white opacity-80">
          {launching ? tgt.stat : cur.stat}
        </div>

        <div className="absolute bottom-3 left-3 flex gap-1">
          {ROCKET_STAGES.map((_, i) => (
            <span
              key={i}
              className="h-1 rounded-full transition-all"
              style={{
                width: i === (launching ? targetStage : stage) ? 14 : 4,
                background:
                  i === (launching ? targetStage : stage)
                    ? "var(--accent)"
                    : "rgba(255,255,255,0.3)",
              }}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={next}
          disabled={launching}
          className="absolute bottom-2.5 right-3 font-mono text-[9px] md:text-[10px] tracking-[0.18em] rounded-full px-3 py-1.5 bg-white/10 hover:bg-accent hover:text-bg text-white transition-all border border-white/30 backdrop-blur-sm disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {cta}
        </button>
      </div>
    </VisualShell>
  );
}

function StarField({ count }: { count: number }) {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className="absolute text-white"
          style={{
            top: `${(i * 17 + 7) % 90}%`,
            left: `${(i * 23 + 11) % 100}%`,
            fontSize: i % 3 === 0 ? "9px" : "5px",
            opacity: 0.4 + ((i * 7) % 60) / 100,
          }}
        >
          ✦
        </span>
      ))}
    </div>
  );
}

function AnimatePlanet({ planet }: { planet: PlanetCfg | null }) {
  if (!planet) return null;
  return (
    <motion.div
      key={`${planet.x}-${planet.y}-${planet.color}`}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="absolute rounded-full"
      style={{
        right: `${100 - planet.x}%`,
        top: `${planet.y}%`,
        width: planet.size,
        height: planet.size,
        background: `radial-gradient(circle at 35% 30%, ${planet.color}, color-mix(in srgb, ${planet.color} 40%, #000))`,
        boxShadow: "inset -4px -3px 6px rgba(0,0,0,0.5)",
      }}
    >
      {planet.ring && (
        <div
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            border: `2px solid color-mix(in srgb, ${planet.color} 70%, transparent)`,
            transform: "scaleX(2.4) scaleY(0.3) rotate(-18deg)",
            opacity: 0.7,
          }}
        />
      )}
    </motion.div>
  );
}

function Rocket({
  flame,
  thrust,
  accent,
}: {
  flame: boolean;
  thrust?: boolean;
  accent?: boolean;
}) {
  const w = accent ? 28 : 20;
  const h = accent ? 56 : 40;
  return (
    <svg
      viewBox="0 0 16 32"
      width={w}
      height={h}
      fill="none"
      style={{ display: "block" }}
    >
      <path d="M8 0 L11 5 V18 H5 V5 Z" fill="#f5f5f4" />
      <path d="M8 0 L11 5 H5 Z" fill="#d4ff00" />
      <circle cx="8" cy="9" r="1.5" fill="#1a4470" />
      <circle cx="7.5" cy="8.5" r="0.5" fill="#a8d0e8" />
      <path d="M5 13 L2 18 V21 H5 Z" fill="#d4ff00" />
      <path d="M11 13 L14 18 V21 H11 Z" fill="#d4ff00" />
      <rect x="5" y="18" width="6" height="2" fill="#d4d4d8" />
      {flame && (
        <>
          <path
            d={thrust ? "M5 20 L8 32 L11 20 Z" : "M6 20 L8 27 L10 20 Z"}
            fill="#ff5a1f"
            style={{
              transformOrigin: "8px 20px",
              animation: "flame-flicker 0.15s ease-in-out infinite",
            }}
          />
          <path
            d={thrust ? "M6 20 L8 28 L10 20 Z" : "M7 20 L8 24 L9 20 Z"}
            fill="#ffe600"
            style={{
              transformOrigin: "8px 20px",
              animation: "flame-flicker 0.1s ease-in-out infinite",
            }}
          />
          {thrust && <path d="M7 20 L8 24 L9 20 Z" fill="#ffffff" />}
        </>
      )}
    </svg>
  );
}

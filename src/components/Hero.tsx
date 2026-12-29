import { useEffect, useRef } from "react";
import { useApp } from "../lib/app";
import { TAGLINE } from "../lib/data";
import { Icon } from "./ui";
import { Mock } from "./Mocks";
import type { MockKind } from "../lib/data";

const PROJECT_IMAGES: Record<MockKind, string> = {
  store: "/images/projects/allure.png",
  admin: "/images/projects/dashboard.png",
  estate: "/images/projects/velora.png",
  menu: "/images/projects/safran.png",
};

function Win({
  kind,
  v,
  url,
  pos,
  z,
  depth,
  float,
  delay,
}: {
  kind: MockKind;
  v: number;
  url: string;
  pos: React.CSSProperties;
  z: number;
  depth: number;
  float: string;
  delay: string;
}) {
  return (
    <div
      className="absolute"
      style={{
        ...pos,
        transformStyle: "preserve-3d",
        transform: `translate3d(calc(var(--mx,0) * ${depth}px), calc(var(--my,0) * ${depth}px), ${z}px)`,
      }}
    >
      <div className={`${float} group`} style={{ animationDelay: delay }}>
        <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-[var(--shadow)] grayscale-[.85] transition-[filter] duration-500 hover:grayscale-0 [@media(pointer:coarse)]:grayscale-[.3]">
          <div
            className="flex items-center gap-1.5 border-b border-line bg-surface px-3 py-2"
            dir="ltr"
          >
            <i className="size-2 rounded-full bg-[#ff5f57]/80" />
            <i className="size-2 rounded-full bg-[#febc2e]/80" />
            <i className="size-2 rounded-full bg-[#28c840]/80" />
            <span className="ms-2 flex-1 truncate rounded-md bg-surface2 px-2 py-0.5 text-[9px] text-muted">
              {url}
            </span>
          </div>
          <Mock kind={kind} v={v} img={PROJECT_IMAGES[kind]} />
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const { t, goSection, rtl } = useApp();
  const stage = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const on = () => {
      if (!reduce)
        el.style.setProperty("--sy", String(Math.min(scrollY, 800) * 0.06));
    };
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);

  const move = (e: React.PointerEvent) => {
    const r = stage.current!.getBoundingClientRect();
    stage.current!.style.setProperty(
      "--mx",
      String(((e.clientX - r.left) / r.width - 0.5) * 2),
    );
    stage.current!.style.setProperty(
      "--my",
      String(((e.clientY - r.top) / r.height - 0.5) * 2),
    );
  };
  const leave = () => {
    stage.current!.style.setProperty("--mx", "0");
    stage.current!.style.setProperty("--my", "0");
  };
  const name = rtl ? "سجعي رجاء" : "Sedjai Radja";
  const side = rtl ? "insetInlineEnd" : "insetInlineStart";
  const sideO = rtl ? "insetInlineStart" : "insetInlineEnd";

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden px-5 pb-16 pt-28 sm:px-8 lg:pt-24"
    >
      <div
        className="hairline-grid pointer-events-none absolute inset-0"
        aria-hidden
      />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-8">
        <div>
          <p className="mb-8 flex items-center gap-2.5 text-[13px] font-medium text-muted">
            <span className="relative flex size-2">
              <span className="ping-soft absolute inset-0 rounded-full bg-[#22c55e]" />
              <span className="relative size-2 rounded-full bg-[#22c55e]" />
            </span>
            {t.hero.available}
          </p>
          <h1
            className={`font-display text-[2.9rem] sm:text-7xl lg:text-[5.2rem] ${rtl ? "leading-[1.3]" : "latin leading-[1.02] tracking-tight"}`}
            dir={rtl ? "rtl" : "ltr"}
            aria-label={name}
          >
            {name.split(" ").map((w, wi) => (
              <span key={wi} className="block" aria-hidden>
                {(rtl ? [w] : w.split("")).map((c, i) => (
                  <span
                    key={i}
                    className="letter"
                    style={{
                      animationDelay: `${0.15 + (wi * 6 + i) * 0.045}s`,
                    }}
                  >
                    {c}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p className="mt-6 font-head text-xl text-accent sm:text-2xl">
            {t.hero.role}
          </p>
          <p className="mt-4 max-w-md border-s border-line ps-4 text-base text-muted">
            {TAGLINE}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <button
              onClick={() => goSection("projects")}
              className="group inline-flex items-center gap-3 rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-on-accent transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[.98]"
            >
              {t.hero.cta}
              <Icon
                name="arrow"
                size={16}
                className="transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
              />
            </button>
            <span className="flex items-center gap-2 text-xs text-muted">
              <Icon name="pin" size={14} />
              {t.hero.based}
              <span className="latin opacity-60" dir="ltr">
                · 35.69°N 0.63°W
              </span>
            </span>
          </div>
        </div>

        <div
          ref={wrap}
          className="relative"
          style={{ transform: "translateY(calc(var(--sy,0) * -1px))" }}
        >
          <div
            ref={stage}
            onPointerMove={move}
            onPointerLeave={leave}
            className="relative h-[330px] sm:h-[480px] lg:h-[560px]"
            style={{ perspective: 1500 }}
            dir="ltr"
          >
            <div
              className="absolute inset-0"
              style={{
                transformStyle: "preserve-3d",
                transform: `rotateX(7deg) rotateY(${rtl ? 14 : -14}deg)`,
              }}
            >
              <Win
                kind="store"
                v={0}
                url="allure.store"
                z={0}
                depth={6}
                float="float-a"
                delay="0s"
                pos={{ [rtl ? sideO : side]: "0%", top: "4%", width: "72%" }}
              />
              <Win
                kind="admin"
                v={0}
                url="allure.store/admin"
                z={70}
                depth={14}
                float="float-b"
                delay="-2s"
                pos={{ [rtl ? side : sideO]: "0%", top: "40%", width: "68%" }}
              />
              <Win
                kind="estate"
                v={0}
                url="velora.estate"
                z={-50}
                depth={-6}
                float="float-b"
                delay="-4s"
                pos={{ [rtl ? side : sideO]: "6%", top: "-2%", width: "46%" }}
              />
              <Win
                kind="menu"
                v={0}
                url="menu.digital"
                z={120}
                depth={22}
                float="float-a"
                delay="-1s"
                pos={{ [rtl ? sideO : side]: "8%", top: "66%", width: "38%" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

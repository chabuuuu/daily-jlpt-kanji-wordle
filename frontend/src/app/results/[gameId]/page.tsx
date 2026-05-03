"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

export default function Results() {
  const params = useParams();
  const gameId = params.gameId;

  return (
    <main className="w-full flex flex-col items-center py-xl px-md md:px-gutter bg-background min-h-screen lg:ml-64 pt-16 lg:pt-0 pb-20 lg:pb-0">
      <div className="w-full max-w-container-max flex justify-between items-center mb-xl">
        <div className="font-label-caps text-label-caps text-primary tracking-widest uppercase">
          Kanji_Wordle
        </div>
        <Link href="/">
          <button aria-label="Close" className="text-outline hover:text-on-surface transition-colors p-sm rounded-full hover:bg-surface-container active:scale-95 transition-transform duration-150">
            <span className="material-symbols-outlined block text-[24px]">close</span>
          </button>
        </Link>
      </div>

      <div className="w-full max-w-container-max flex flex-col gap-xl">
        <header className="flex flex-col items-center justify-center text-center gap-sm">
          <h1 className="font-headline-xl text-headline-xl text-primary tracking-tight uppercase" style={{ textShadow: "0 0 24px rgba(186, 195, 255, 0.15)" }}>Victory</h1>
          <p className="font-body-md text-body-md text-on-surface-variant">Module completed in 4 attempts.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg w-full">
          <article className="col-span-1 lg:col-span-8 bg-surface border border-outline-variant rounded-xl p-xl flex flex-col items-center justify-center relative overflow-hidden group">
            <div className="absolute inset-0 opacity-50 z-0" style={{ backgroundImage: "linear-gradient(to right, rgba(67, 70, 87, 0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(67, 70, 87, 0.2) 1px, transparent 1px)", backgroundSize: "24px 24px" }}></div>
            <div className="relative z-10 flex flex-col items-center gap-md">
              <div className="font-japanese-display text-japanese-display text-[140px] leading-none text-on-surface drop-shadow-lg">
                調
              </div>
              <div className="flex items-center gap-lg bg-surface-container-high px-md py-sm rounded-full border border-surface-container-highest mt-sm">
                <span className="font-body-lg text-body-lg text-on-surface">ちょう</span>
                <div className="w-px h-4 bg-outline-variant"></div>
                <span className="font-label-caps text-label-caps text-on-surface-variant">CHOU</span>
              </div>
              <h2 className="font-headline-lg text-headline-lg text-primary mt-sm text-center">
                Investigate, Tune, Tone
              </h2>
            </div>
          </article>

          <aside className="col-span-1 lg:col-span-4 bg-surface-container-low border border-outline-variant rounded-xl p-lg flex flex-col justify-between relative overflow-hidden">
            <h3 className="font-label-caps text-label-caps text-outline mb-md uppercase">Share Terminal</h3>
            <div className="flex-grow flex flex-col justify-center items-center py-lg">
              <div className="grid grid-cols-5 gap-unit w-fit">
                {/* Simulated Grid Results */}
                {[
                  ["bg-surface-container-highest", "bg-surface-container-highest", "bg-outline", "bg-surface-container-highest", "bg-primary opacity-80"],
                  ["bg-surface-container-highest", "bg-outline", "bg-surface-container-highest", "bg-outline", "bg-primary opacity-80"],
                  ["bg-primary opacity-80", "bg-outline", "bg-outline", "bg-surface-container-highest", "bg-primary opacity-80"],
                  ["bg-primary shadow-[0_0_8px_rgba(0,67,255,0.5)] border-primary-fixed", "bg-primary shadow-[0_0_8px_rgba(0,67,255,0.5)] border-primary-fixed", "bg-primary shadow-[0_0_8px_rgba(0,67,255,0.5)] border-primary-fixed", "bg-primary shadow-[0_0_8px_rgba(0,67,255,0.5)] border-primary-fixed", "bg-primary shadow-[0_0_8px_rgba(0,67,255,0.5)] border-primary-fixed"],
                  ["bg-surface opacity-50", "bg-surface opacity-50", "bg-surface opacity-50", "bg-surface opacity-50", "bg-surface opacity-50"]
                ].map((row, rIdx) => (
                  row.map((cls, cIdx) => (
                    <div key={`${rIdx}-${cIdx}`} className={`w-8 h-8 rounded-sm border border-outline-variant ${cls}`}></div>
                  ))
                ))}
              </div>
            </div>
            <button className="w-full bg-primary text-on-primary font-label-caps text-label-caps py-md rounded-md flex justify-center items-center gap-sm active:scale-95 transition-all duration-150 hover:shadow-[0_0_12px_rgba(0,67,255,0.4)]">
              <span className="material-symbols-outlined block text-[18px]">share</span>
              COPY RESULT
            </button>
          </aside>

          <div className="col-span-1 lg:col-span-12 grid grid-cols-1 md:grid-cols-2 gap-lg mt-sm">
            <section className="bg-surface-container border border-surface-container-highest rounded-xl p-lg flex flex-col gap-md">
              <h3 className="font-label-caps text-label-caps text-outline uppercase flex items-center gap-sm">
                <span className="material-symbols-outlined text-[16px]">account_tree</span>
                Structural Breakdown
              </h3>
              <div className="flex flex-col gap-sm">
                <div className="flex items-center gap-md p-sm rounded-lg bg-surface border border-outline-variant/50">
                  <div className="w-12 h-12 flex items-center justify-center bg-surface-container-high rounded text-on-surface font-japanese-display text-[24px]">言</div>
                  <div className="flex flex-col">
                    <span className="font-label-caps text-label-caps text-on-surface-variant">LEFT RADICAL</span>
                    <span className="font-body-md text-body-md text-on-surface">Words, to speak (gonben)</span>
                  </div>
                </div>
                <div className="flex items-center gap-md p-sm rounded-lg bg-surface border border-outline-variant/50">
                  <div className="w-12 h-12 flex items-center justify-center bg-surface-container-high rounded text-on-surface font-japanese-display text-[24px]">周</div>
                  <div className="flex flex-col">
                    <span className="font-label-caps text-label-caps text-on-surface-variant">RIGHT COMPONENT</span>
                    <span className="font-body-md text-body-md text-on-surface">Circumference, everywhere</span>
                  </div>
                </div>
              </div>
            </section>

            <section className="bg-surface-container border border-surface-container-highest rounded-xl p-lg flex flex-col gap-md">
              <h3 className="font-label-caps text-label-caps text-outline uppercase flex items-center gap-sm">
                <span className="material-symbols-outlined text-[16px]">menu_book</span>
                Contextual Usage
              </h3>
              <div className="flex flex-col gap-lg h-full justify-center">
                <div className="flex flex-col gap-xs">
                  <p className="font-body-lg text-body-lg text-on-surface leading-relaxed">
                    原因を<span className="text-primary font-medium border-b border-primary/50 pb-xs">調</span>べる。
                  </p>
                  <p className="font-body-md text-body-md text-on-surface-variant italic opacity-80">Gen'in o shiraberu.</p>
                  <p className="font-body-md text-body-md text-on-surface mt-xs">To investigate the cause.</p>
                </div>
                <div className="w-full h-px bg-outline-variant/30"></div>
                <div className="flex flex-col gap-xs">
                  <p className="font-body-lg text-body-lg text-on-surface leading-relaxed">
                    <span className="text-primary font-medium border-b border-primary/50 pb-xs">調</span>子はどうですか？
                  </p>
                  <p className="font-body-md text-body-md text-on-surface-variant italic opacity-80">Choushi wa dou desu ka?</p>
                  <p className="font-body-md text-body-md text-on-surface mt-xs">How is your condition/tone?</p>
                </div>
              </div>
            </section>
          </div>
        </div>

        <div className="flex justify-center mt-md mb-xl">
          <Link href="/">
            <button className="bg-transparent border border-outline-variant text-on-surface hover:text-primary hover:border-primary font-label-caps text-label-caps py-md px-xl rounded-md transition-colors active:scale-95 duration-150 uppercase tracking-widest flex items-center gap-sm">
              Next Module
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </button>
          </Link>
        </div>
      </div>
    </main>
  );
}

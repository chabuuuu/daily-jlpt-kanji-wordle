"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { apiFetch } from "@/lib/api";

export default function Home() {
  const [selectedLevel, setSelectedLevel] = useState("N3");
  const [profile, setProfile] = useState<{streak: number, progress: Record<string, number>}>({ streak: 0, progress: {} });

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await apiFetch("/user/profile");
        if (res) setProfile(res);
      } catch (err) {
        console.error("Failed to load profile", err);
      }
    };
    loadProfile();
  }, []);

  return (
    <main className="lg:ml-64 pt-16 lg:pt-0 pb-20 lg:pb-0 min-h-screen bg-background">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12 py-12 lg:py-16">
        <header className="mb-xxl max-w-2xl">
          <h2 className="font-headline-xl text-headline-xl text-on-surface mb-sm">Select Game Mode</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Hone your reading and comprehension skills across different Japanese scripts. Choose a level to begin the daily challenge.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          <div className="md:col-span-8 bg-surface-container rounded-xl border border-outline-variant p-8 relative overflow-hidden surface-texture group hover:border-outline transition-colors duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-container/10 to-transparent pointer-events-none"></div>
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <span className="font-label-caps text-label-caps text-primary mb-2 block uppercase">Daily Challenge</span>
                  <h3 className="font-headline-lg text-headline-lg text-on-surface">Kanji Mastery {selectedLevel}</h3>
                </div>
                <div className="flex items-center gap-2 bg-surface-container-high px-4 py-2 rounded-full border border-outline-variant">
                  <span className="material-symbols-outlined text-primary text-sm icon-fill">local_fire_department</span>
                  <span className="font-label-caps text-label-caps text-on-surface">{profile.streak} DAY STREAK</span>
                </div>
              </div>
              <div className="flex items-end justify-between mt-auto">
                <div className="max-w-xs">
                  <p className="font-body-md text-body-md text-on-surface-variant mb-6">Today's puzzle focuses on compound verbs and advanced readings.</p>
                  <Link href={`/play/kanji/${selectedLevel.toLowerCase()}`}>
                    <button className="bg-primary text-on-primary px-8 py-3 rounded text-sm font-bold tracking-wide transition-all active:scale-[0.98] hover:shadow-[0_0_8px_rgba(0,67,255,0.4)]">
                      PLAY NOW
                    </button>
                  </Link>
                </div>
                <div className="hidden sm:block opacity-10">
                  <span className="font-japanese-display text-[120px] leading-none text-on-surface font-light">漢</span>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-4 bg-surface-container-low rounded-xl border border-outline-variant p-6 flex flex-col surface-texture">
            <span className="font-label-caps text-label-caps text-on-surface-variant mb-6 block uppercase border-b border-outline-variant pb-2">Overall Progress</span>
            <div className="space-y-6 flex-1">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-on-surface">N5 - N4 Foundation</span>
                  <span className="text-primary font-mono">{profile.progress['N5'] || 0}%</span>
                </div>
                <div className="h-1 bg-surface-container-high rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full shadow-[0_0_8px_rgba(0,67,255,0.6)]" style={{ width: `${profile.progress['N5'] || 0}%` }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-on-surface">N3 Intermediate</span>
                  <span className="text-primary font-mono">{profile.progress['N3'] || 0}%</span>
                </div>
                <div className="h-1 bg-surface-container-high rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full shadow-[0_0_8px_rgba(0,67,255,0.6)]" style={{ width: `${profile.progress['N3'] || 0}%` }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-1 md:col-span-12 mt-12 mb-4">
            <h3 className="font-headline-md text-headline-md text-on-surface border-b border-outline-variant pb-4">Select Level</h3>
          </div>

          <div className="col-span-1 md:col-span-12 grid grid-cols-2 md:grid-cols-5 gap-4">
            {['N5', 'N4', 'N3', 'N2', 'N1'].map((level) => {
              const isActive = selectedLevel === level;
              const isLocked = level === 'N1';
              return (
                <button
                  key={level}
                  onClick={() => !isLocked && setSelectedLevel(level)}
                  className={`border rounded-lg p-6 flex flex-col items-center justify-center gap-2 transition-colors relative ${isActive ? 'bg-surface-container-high border-primary border-2 shadow-[0_0_15px_rgba(0,67,255,0.15)]' : 'bg-surface border-outline-variant hover:bg-surface-container-high hover:border-outline'} ${isLocked ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer group'}`}
                >
                  {isActive && <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary shadow-[0_0_5px_rgba(0,67,255,0.8)]"></div>}
                  {isLocked && <span className="material-symbols-outlined text-outline-variant text-sm absolute top-3 right-3">lock</span>}
                  <span className={`font-label-caps text-label-caps ${isActive ? 'text-primary' : isLocked ? 'text-on-surface-variant' : 'text-on-surface-variant group-hover:text-primary transition-colors'}`}>
                    {level === 'N5' ? 'BEGINNER' : level === 'N4' ? 'BASIC' : level === 'N3' ? 'INTERMEDIATE' : level === 'N2' ? 'ADVANCED' : 'MASTERY'}
                  </span>
                  <span className={`font-headline-lg text-headline-lg ${isLocked ? 'text-outline-variant' : 'text-on-surface'}`}>{level}</span>
                </button>
              );
            })}
          </div>

          <div className="col-span-1 md:col-span-12 mt-12 mb-4">
            <h3 className="font-headline-md text-headline-md text-on-surface border-b border-outline-variant pb-4">Game Modes</h3>
          </div>

          <div className="col-span-1 md:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href={`/play/kanji/${selectedLevel.toLowerCase()}`}>
              <div className="bg-surface-container rounded-xl border border-outline-variant p-6 hover:border-primary transition-all cursor-pointer group hover:-translate-y-1 h-full">
                <div className="w-12 h-12 bg-surface-container-high rounded border border-outline-variant flex items-center justify-center mb-6 group-hover:bg-primary-container/20 transition-colors">
                  <span className="font-japanese-display text-xl text-on-surface">字</span>
                </div>
                <h4 className="font-headline-md text-headline-md text-on-surface mb-2 text-[20px]">Kanji Wordle</h4>
                <p className="font-body-md text-body-md text-on-surface-variant text-sm">Guess the compound word using kanji characters based on radical hints.</p>
              </div>
            </Link>

            <Link href={`/play/kana/${selectedLevel.toLowerCase()}`}>
              <div className="bg-surface-container rounded-xl border border-outline-variant p-6 hover:border-primary transition-all cursor-pointer group hover:-translate-y-1 h-full">
                <div className="w-12 h-12 bg-surface-container-high rounded border border-outline-variant flex items-center justify-center mb-6 group-hover:bg-primary-container/20 transition-colors">
                  <span className="font-japanese-display text-xl text-on-surface">あ</span>
                </div>
                <h4 className="font-headline-md text-headline-md text-on-surface mb-2 text-[20px]">Kana Wordle</h4>
                <p className="font-body-md text-body-md text-on-surface-variant text-sm">Practice reading speed with Hiragana and Katakana vocabulary puzzles.</p>
              </div>
            </Link>

            <Link href={`/play/romaji/${selectedLevel.toLowerCase()}`}>
              <div className="bg-surface-container rounded-xl border border-outline-variant p-6 hover:border-primary transition-all cursor-pointer group hover:-translate-y-1 h-full">
                <div className="w-12 h-12 bg-surface-container-high rounded border border-outline-variant flex items-center justify-center mb-6 group-hover:bg-primary-container/20 transition-colors">
                  <span className="font-headline-lg text-lg text-on-surface font-mono">A</span>
                </div>
                <h4 className="font-headline-md text-headline-md text-on-surface mb-2 text-[20px]">Romaji Wordle</h4>
                <p className="font-body-md text-body-md text-on-surface-variant text-sm">Focus on meaning and vocabulary without script recognition barriers.</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

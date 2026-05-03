"use client";

import { useState } from "react";
import { apiFetch } from "@/lib/api";

interface DailyWord {
  id: number;
  date: string;
  jlpt_level: string;
  mode: string;
  word: string;
  kana: string;
  romaji: string;
  meaning: string;
}

export default function AdminPortal() {
  const [level, setLevel] = useState("N3");
  const [mode, setMode] = useState("kanji");
  const [loading, setLoading] = useState(false);
  const [recentGeneration, setRecentGeneration] = useState<DailyWord | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await apiFetch("/admin/generate", {
        method: "POST",
        body: JSON.stringify({ level, mode }),
      });
      setRecentGeneration(res);
      alert(`Success! Generated: ${res.word} (${res.meaning})`);
    } catch (err: any) {
      alert(`Error generating: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex-1 w-full pt-[80px] lg:pl-64 pb-xxl px-gutter lg:px-xl max-w-container-max mx-auto min-h-screen bg-background">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-xl gap-lg">
        <div>
          <h1 className="font-headline-xl text-headline-xl text-on-surface mb-xs">Data Management</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">System administration and content generation.</p>
        </div>
        
        <div className="flex flex-col md:flex-row items-center gap-sm">
          <select 
            value={level} 
            onChange={(e) => setLevel(e.target.value)}
            className="bg-surface border border-outline-variant text-on-surface px-md py-sm rounded-DEFAULT"
          >
            {['N5', 'N4', 'N3', 'N2', 'N1'].map(l => <option key={l} value={l}>{l}</option>)}
          </select>
          <select 
            value={mode} 
            onChange={(e) => setMode(e.target.value)}
            className="bg-surface border border-outline-variant text-on-surface px-md py-sm rounded-DEFAULT"
          >
            <option value="kanji">Kanji</option>
            <option value="kana">Kana</option>
            <option value="romaji">Romaji</option>
          </select>
          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="flex items-center gap-sm bg-inverse-primary text-on-primary-fixed px-lg py-md rounded-DEFAULT font-label-caps text-label-caps hover:shadow-[0_0_8px_2px_rgba(0,67,255,0.4)] transition-all duration-200 active:scale-95 disabled:opacity-50 group border border-transparent"
          >
            <span className="material-symbols-outlined text-[18px] group-hover:animate-pulse">auto_awesome</span>
            {loading ? "Generating..." : "Generate AI Challenge"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg">
        <div className="lg:col-span-4 bg-surface-container-low border border-outline-variant rounded-lg p-lg flex flex-col gap-md">
          <div className="flex justify-between items-center mb-sm">
            <span className="font-label-caps text-label-caps text-tertiary-fixed-dim">System Status</span>
            <span className="flex items-center gap-xs text-[12px] text-[#4ade80]">
              <span className="w-2 h-2 rounded-full bg-[#4ade80]"></span> Online
            </span>
          </div>
          <div className="grid grid-cols-2 gap-md">
            <div>
              <div className="font-headline-lg text-headline-lg text-on-surface">12.4k</div>
              <div className="font-body-md text-body-md text-on-surface-variant text-sm">Active Words</div>
            </div>
            <div>
              <div className="font-headline-lg text-headline-lg text-on-surface">84</div>
              <div className="font-body-md text-body-md text-on-surface-variant text-sm">N1 Kanji</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 bg-surface border border-outline-variant rounded-lg p-lg">
          <h3 className="font-headline-md text-headline-md text-on-surface mb-lg">Recent AI Generations</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant/50">
                  <th className="py-sm font-label-caps text-label-caps text-on-surface-variant">Word</th>
                  <th className="py-sm font-label-caps text-label-caps text-on-surface-variant">Meaning</th>
                  <th className="py-sm font-label-caps text-label-caps text-on-surface-variant">Level</th>
                  <th className="py-sm font-label-caps text-label-caps text-on-surface-variant text-right">Date</th>
                </tr>
              </thead>
              <tbody className="font-body-md text-body-md text-on-surface">
                {recentGeneration && (
                  <tr className="border-b border-outline-variant/20 bg-primary/10 transition-colors">
                    <td className="py-md font-japanese-display text-lg">{recentGeneration.word}</td>
                    <td className="py-md">{recentGeneration.meaning}</td>
                    <td className="py-md"><span className="px-sm py-xs bg-surface-container-highest rounded-full font-label-caps text-[10px]">{recentGeneration.jlpt_level}</span></td>
                    <td className="py-md text-right text-on-surface-variant">{recentGeneration.date}</td>
                  </tr>
                )}
                <tr className="border-b border-outline-variant/20 hover:bg-surface-container-high/30 transition-colors">
                  <td className="py-md font-japanese-display text-lg">試験</td>
                  <td className="py-md">Examination</td>
                  <td className="py-md"><span className="px-sm py-xs bg-surface-container-highest rounded-full font-label-caps text-[10px]">JLPT N3</span></td>
                  <td className="py-md text-right text-on-surface-variant">2023-10-27</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </main>
  );
}

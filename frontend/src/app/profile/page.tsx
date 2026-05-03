"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";

interface Flashcard {
  tag: string;
  word: string;
  meaning: string;
}

interface LeaderboardUser {
  rank: number;
  user_id: string;
  name?: string;
  streak: number;
}

export default function Profile() {
  const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [flashRes, leaderRes] = await Promise.all([
          apiFetch("/user/flashcards"),
          apiFetch("/user/leaderboard")
        ]);
        setFlashcards(flashRes || []);
        setLeaderboard(leaderRes || []);
      } catch (err) {
        console.error("Failed to load profile data", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <main className="lg:ml-64 pt-20 md:pt-24 pb-24 px-6 md:px-12 max-w-[1200px] mx-auto min-h-screen bg-background text-on-surface">
      <div className="mb-xl">
        <h1 className="font-headline-xl text-headline-xl text-on-surface mb-2">Learning Dashboard</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant">Review missed items and track your global standing.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
        <div className="lg:col-span-2 space-y-md">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-headline-lg text-headline-lg text-on-surface">Words for Review</h2>
            <span className="font-label-caps text-label-caps text-primary px-3 py-1 rounded-full border border-primary/30 bg-primary/10">
              {flashcards.length} ITEMS PENDING
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-sm">
            {loading ? (
              <div className="col-span-2 text-center text-on-surface-variant py-8">Loading flashcards...</div>
            ) : flashcards.length === 0 ? (
              <div className="col-span-2 text-center text-on-surface-variant py-8">No flashcards for review.</div>
            ) : (
              flashcards.map((flashcard, idx) => (
                <div key={idx} className="bg-surface-container border border-outline-variant p-lg rounded-xl flex flex-col items-center justify-center relative overflow-hidden group hover:border-primary transition-colors cursor-pointer">
                  <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <span className="font-label-caps text-label-caps text-on-surface-variant absolute top-4 left-4">{flashcard.tag || "REVIEW"}</span>
                  <div className="font-japanese-display text-japanese-display text-on-surface mt-8 mb-4">{flashcard.word}</div>
                  <div className="font-body-md text-body-md text-on-surface-variant">{flashcard.meaning}</div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-headline-lg text-headline-lg text-on-surface">Leaderboard</h2>
            <span className="material-symbols-outlined text-primary">emoji_events</span>
          </div>

          <div className="bg-surface-container border border-outline-variant rounded-xl overflow-hidden flex flex-col h-[calc(100%-3rem)] min-h-[400px]">
            <div className="p-4 border-b border-outline-variant bg-surface-container-high">
              <div className="flex justify-between items-center">
                <span className="font-label-caps text-label-caps text-on-surface-variant">GLOBAL RANK</span>
                <span className="font-label-caps text-label-caps text-primary">#42</span>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              {loading ? (
                <div className="text-center text-on-surface-variant py-4">Loading...</div>
              ) : (
                leaderboard.map((user) => {
                  const isTop = user.rank <= 3;
                  return (
                    <div key={user.rank} className={`flex items-center justify-between p-3 rounded-lg ${isTop ? 'bg-surface-container-highest border border-outline-variant/50' : 'hover:bg-surface-container-high transition-colors'}`}>
                      <div className="flex items-center gap-3">
                        <span className="font-label-caps text-label-caps text-on-surface-variant w-4 text-center">{user.rank}</span>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${isTop ? 'bg-primary/20 border border-primary/50' : 'bg-surface-bright'}`}>
                          <span className={`material-symbols-outlined text-sm ${isTop ? 'text-primary' : 'text-on-surface-variant'}`}>person</span>
                        </div>
                        <span className="font-body-md text-body-md text-on-surface max-w-[100px] truncate">{user.name || `User ${user.user_id}`}</span>
                      </div>
                      <span className={`font-label-caps text-label-caps ${isTop ? 'text-primary' : 'text-on-surface-variant'}`}>{user.streak}🔥</span>
                    </div>
                  );
                })
              )}

              {!loading && (
                <>
                  <div className="flex justify-center py-2">
                    <span className="material-symbols-outlined text-on-surface-variant text-sm">more_vert</span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-lg bg-primary/10 border border-primary/30">
                    <div className="flex items-center gap-3">
                      <span className="font-label-caps text-label-caps text-primary w-4 text-center">42</span>
                      <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                        <span className="material-symbols-outlined text-on-primary text-sm">person</span>
                      </div>
                      <span className="font-body-md text-body-md text-primary font-medium">You</span>
                    </div>
                    <span className="font-label-caps text-label-caps text-primary">12🔥</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

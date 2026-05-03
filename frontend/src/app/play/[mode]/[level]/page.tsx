"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { apiFetch } from "@/lib/api";

interface DailyWord {
  id: number;
  date: string;
  word: string;
}

export default function Gameplay() {
  const params = useParams();
  const router = useRouter();
  const mode = params.mode as string;
  const level = params.level as string;

  const [wordData, setWordData] = useState<DailyWord | null>(null);
  const [loading, setLoading] = useState(true);
  
  // Array of strings representing letters in the current guess
  const [currentGuess, setCurrentGuess] = useState<string[]>([]);
  // Previous guesses and their feedback
  const [pastGuesses, setPastGuesses] = useState<{word: string[], feedback: number[]}[]>([]);
  
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchWord = async () => {
      try {
        const data = await apiFetch(`/game/daily?level=${level.toUpperCase()}&mode=${mode}`);
        setWordData(data);
      } catch (err: any) {
        setError(err.message || "No daily challenge found for today");
      } finally {
        setLoading(false);
      }
    };
    fetchWord();
  }, [level, mode]);

  const targetLength = wordData ? Array.from(wordData.word).length : 4; // fallback to 4
  const maxGuesses = 6;

  // Key handlers
  const handleKey = (key: string) => {
    if (currentGuess.length < targetLength) {
      setCurrentGuess([...currentGuess, key]);
    }
  };

  const handleBackspace = () => {
    setCurrentGuess(currentGuess.slice(0, -1));
  };

  const handleSubmit = async () => {
    if (currentGuess.length !== targetLength || !wordData) return;
    
    const guessStr = currentGuess.join("");
    try {
      const res = await apiFetch("/game/guess", {
        method: "POST",
        body: JSON.stringify({
          session_id: 1, // mocked session id until full game session flow
          word_id: wordData.id,
          guess: guessStr
        })
      });

      setPastGuesses([...pastGuesses, { word: currentGuess, feedback: res.feedback }]);
      setCurrentGuess([]);

      if (res.won) {
        setTimeout(() => router.push(`/results/${wordData.id}?won=true`), 1000);
      } else if (pastGuesses.length + 1 >= maxGuesses) {
        setTimeout(() => router.push(`/results/${wordData.id}?won=false`), 1000);
      }
    } catch (err: any) {
      setError(err.message);
    }
  };

  const getTileStatusClass = (feedbackStatus: number | undefined) => {
    if (feedbackStatus === 2) return "bg-game-correct text-white border-game-correct shadow-[inset_0_0_10px_rgba(255,255,255,0.2)]";
    if (feedbackStatus === 1) return "bg-game-present text-white border-game-present";
    if (feedbackStatus === 0) return "bg-game-absent text-white border-game-absent";
    return "bg-surface border-surface-container-highest text-on-surface";
  };

  if (loading) return <main className="flex-1 lg:ml-64 flex items-center justify-center min-h-screen">Loading...</main>;

  return (
    <main className="flex-1 lg:ml-64 pt-16 lg:pt-0 pb-20 lg:pb-0 flex flex-col items-center justify-between min-h-screen bg-background">
      <div className="w-full max-w-lg px-4 py-6 flex justify-between items-center mt-16 lg:mt-0">
        <div className="flex items-center gap-2 px-3 py-1 bg-surface-container rounded-full border border-surface-container-highest">
          <span className="font-label-caps text-label-caps text-primary uppercase">{level} - {mode}</span>
        </div>
        {error && <div className="text-red-500 text-sm">{error}</div>}
      </div>

      <div className="flex-1 flex items-center justify-center w-full px-4 mb-8">
        <div className="grid gap-2 w-full max-w-[320px]" style={{ gridTemplateRows: `repeat(${maxGuesses}, minmax(0, 1fr))` }}>
          {Array.from({ length: maxGuesses }).map((_, rowIndex) => {
            const isPastRow = rowIndex < pastGuesses.length;
            const isCurrentRow = rowIndex === pastGuesses.length;
            const guessData = isPastRow ? pastGuesses[rowIndex] : null;

            return (
              <div key={rowIndex} className="grid gap-2" style={{ gridTemplateColumns: `repeat(${targetLength}, minmax(0, 1fr))` }}>
                {Array.from({ length: targetLength }).map((_, colIndex) => {
                  let letter = "";
                  let statusClass = "bg-surface border-surface-container-highest text-on-surface";
                  
                  if (isPastRow && guessData) {
                    letter = guessData.word[colIndex];
                    statusClass = getTileStatusClass(guessData.feedback[colIndex]);
                  } else if (isCurrentRow && colIndex < currentGuess.length) {
                    letter = currentGuess[colIndex];
                    statusClass = "bg-surface text-on-surface border-primary shadow-[0_0_8px_rgba(0,67,255,0.3)]";
                  }

                  return (
                    <div
                      key={colIndex}
                      className={`aspect-square flex items-center justify-center text-japanese-display font-japanese-display border-2 rounded transition-colors ${statusClass}`}
                    >
                      {letter}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>

      <div className="w-full max-w-2xl px-2 pb-6">
        <div className="flex flex-col gap-2">
          {/* Mock Japanese Keyboard for demonstration - real implementation would need full kana map or IME support */}
          <div className="flex justify-center gap-1.5">
            {["あ", "い", "う", "え", "お", "か", "き"].map((key) => (
              <button key={key} onClick={() => handleKey(key)} className="flex-1 py-4 bg-surface-container-high rounded text-on-surface font-headline-md text-headline-md hover:bg-surface-bright active:bg-surface-container-highest border border-surface-container-highest">
                {key}
              </button>
            ))}
          </div>
          <div className="flex justify-center gap-1.5 px-4">
            {["く", "け", "こ", "さ", "し", "す", "せ"].map((key) => (
              <button key={key} onClick={() => handleKey(key)} className="flex-1 py-4 bg-surface-container-high rounded text-on-surface font-headline-md text-headline-md hover:bg-surface-bright active:bg-surface-container-highest border border-surface-container-highest">
                {key}
              </button>
            ))}
          </div>
          <div className="flex justify-center gap-1.5">
            <button onClick={handleSubmit} className="flex-[1.5] py-4 bg-surface-container-highest rounded text-on-surface font-label-caps text-label-caps flex items-center justify-center hover:bg-surface-bright border border-surface-container-highest">
              ENTER
            </button>
            {["そ", "た", "ち"].map((key) => (
              <button key={key} onClick={() => handleKey(key)} className="flex-1 py-4 bg-surface-container-high rounded text-on-surface font-headline-md text-headline-md hover:bg-surface-bright active:bg-surface-container-highest border border-surface-container-highest">
                {key}
              </button>
            ))}
            <button onClick={handleBackspace} className="flex-[1.5] py-4 bg-surface-container-highest rounded text-on-surface font-label-caps text-label-caps flex items-center justify-center hover:bg-surface-bright border border-surface-container-highest">
              <span className="material-symbols-outlined">backspace</span>
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

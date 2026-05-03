import type { Metadata } from "next";
import { Manrope, Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "600", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Kanji Wordle",
  description: "Daily JLPT Kanji Wordle",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body
        className={`${manrope.variable} ${spaceGrotesk.variable} ${inter.variable} bg-background text-on-background antialiased min-h-screen font-body-md text-body-md overflow-x-hidden selection:bg-primary-container selection:text-on-primary-container`}
      >
        <header className="fixed top-0 w-full z-50 flex justify-between items-center px-6 h-16 bg-stone-950/80 backdrop-blur-md font-['Manrope'] tracking-tight border-b border-stone-800 lg:hidden">
          <div className="text-lg font-bold tracking-tighter uppercase text-blue-500">
            KANJI_WORDLE
          </div>
          <div className="flex items-center gap-4">
            <button className="hover:bg-stone-900/50 transition-colors duration-200 active:scale-95 transition-transform p-2 rounded text-stone-500">
              <span className="material-symbols-outlined">account_circle</span>
            </button>
            <button className="hover:bg-stone-900/50 transition-colors duration-200 active:scale-95 transition-transform p-2 rounded text-stone-500">
              <span className="material-symbols-outlined">leaderboard</span>
            </button>
            <button className="hover:bg-stone-900/50 transition-colors duration-200 active:scale-95 transition-transform p-2 rounded text-stone-500">
              <span className="material-symbols-outlined">settings</span>
            </button>
          </div>
        </header>

        <nav className="hidden lg:flex flex-col w-64 fixed left-0 top-0 h-full z-40 bg-stone-950 font-['Manrope'] text-sm uppercase tracking-widest border-r border-stone-800">
          <div className="px-6 py-8">
            <h1 className="text-blue-500 font-black text-xl mb-2">Mastery Hub</h1>
            <p className="text-stone-500 text-xs tracking-wider">JLPT Proficiency</p>
          </div>
          <div className="flex-1 flex flex-col mt-8">
            <Link className="flex items-center gap-4 px-6 py-4 transition-all duration-300 ease-out text-stone-500 hover:text-stone-300 hover:bg-stone-900 group" href="/">
              <span className="material-symbols-outlined group-hover:text-stone-300 transition-colors">grid_view</span>
              <span className="group-hover:text-stone-300 transition-colors">Home</span>
            </Link>
            <Link className="flex items-center gap-4 px-6 py-4 transition-all duration-300 ease-out text-stone-500 hover:text-stone-300 hover:bg-stone-900 group" href="/learn">
              <span className="material-symbols-outlined group-hover:text-stone-300 transition-colors">style</span>
              <span className="group-hover:text-stone-300 transition-colors">Flashcards</span>
            </Link>
            <Link className="flex items-center gap-4 px-6 py-4 transition-all duration-300 ease-out text-stone-500 hover:text-stone-300 hover:bg-stone-900 group" href="/leaderboard">
              <span className="material-symbols-outlined group-hover:text-stone-300 transition-colors">emoji_events</span>
              <span className="group-hover:text-stone-300 transition-colors">Leaderboard</span>
            </Link>
            <Link className="flex items-center gap-4 px-6 py-4 transition-all duration-300 ease-out text-stone-500 hover:text-stone-300 hover:bg-stone-900 group" href="/admin">
              <span className="material-symbols-outlined group-hover:text-stone-300 transition-colors">terminal</span>
              <span className="group-hover:text-stone-300 transition-colors">Admin</span>
            </Link>
            <Link className="flex items-center gap-4 px-6 py-4 transition-all duration-300 ease-out text-stone-500 hover:text-stone-300 hover:bg-stone-900 mt-auto group border-t border-stone-800" href="/profile">
              <span className="material-symbols-outlined group-hover:text-stone-300 transition-colors">person</span>
              <span className="group-hover:text-stone-300 transition-colors">Profile</span>
            </Link>
          </div>
        </nav>

        {children}

        <nav className="lg:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-16 px-4 bg-stone-950/90 backdrop-blur-lg border-t border-stone-800 font-['Manrope'] text-[10px] font-bold uppercase">
          <Link className="flex flex-col items-center justify-center text-blue-500 scale-110 active:bg-stone-900 transition-all duration-200 w-full h-full" href="/">
            <span className="material-symbols-outlined icon-fill mb-1">videogame_asset</span>
            <span>Play</span>
          </Link>
          <Link className="flex flex-col items-center justify-center text-stone-500 active:bg-stone-900 transition-all duration-200 w-full h-full" href="/learn">
            <span className="material-symbols-outlined mb-1">menu_book</span>
            <span>Learn</span>
          </Link>
          <Link className="flex flex-col items-center justify-center text-stone-500 active:bg-stone-900 transition-all duration-200 w-full h-full" href="/leaderboard">
            <span className="material-symbols-outlined mb-1">military_tech</span>
            <span>Rank</span>
          </Link>
          <Link className="flex flex-col items-center justify-center text-stone-500 active:bg-stone-900 transition-all duration-200 w-full h-full" href="/profile">
            <span className="material-symbols-outlined mb-1">account_circle</span>
            <span>Profile</span>
          </Link>
        </nav>
      </body>
    </html>
  );
}

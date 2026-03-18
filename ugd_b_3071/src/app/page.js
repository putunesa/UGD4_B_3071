'use client'

import React, { useState, useEffect, useRef } from "react";
import GameBoard from "../components/GameBoard";
import ScoreBoard from "../components/ScoreBoard";

import { GiCardJoker } from "react-icons/gi";
import { FaAppleAlt, FaLemon, FaHeart, FaStar, FaMoon, FaSun, FaBolt, FaLeaf } from "react-icons/fa";

const ICONS = [
  { icon: FaAppleAlt, color: "#ef4444" },
  { icon: FaLemon, color: "#eab308" },
  { icon: FaHeart, color: "#ec4899" },
  { icon: FaStar, color: "#f97316" },
  { icon: FaMoon, color: "#6366f1" },
  { icon: FaSun, color: "#facc15" },
  { icon: FaBolt, color: "#f59e0b" },
  { icon: FaLeaf, color: "#22c55e" },
];

const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const createCards = (pairs) => {
  const selected = ICONS.slice(0, pairs);

  const cards = selected.flatMap((item, index) => [
    { id: index * 2, icon: item.icon, color: item.color, pairId: index },
    { id: index * 2 + 1, icon: item.icon, color: item.color, pairId: index }
  ]);

  return shuffleArray(cards);
};

export default function Home() {

  const [difficulty, setDifficulty] = useState("easy");

  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);

  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);

  const timerRef = useRef(null);

  const getPairs = () => {
    if (difficulty === "easy") return 4;
    if (difficulty === "medium") return 6;
    return 8;
  };

  useEffect(() => {

    if (matchedCards.length === getPairs() * 2) {
      clearInterval(timerRef.current);
      return;
    }

    if (!timerRef.current) {
      timerRef.current = setInterval(() => {
        setTime(t => t + 1);
      }, 1000);
    }

    return () => clearInterval(timerRef.current);

  }, [matchedCards]);

  useEffect(() => {
    setCards(createCards(getPairs()));
    setMoves(0);
    setMatchedCards([]);
    setFlippedCards([]);
    setTime(0);

    clearInterval(timerRef.current);
    timerRef.current = null;

  }, [difficulty]);

  useEffect(() => {

    if (flippedCards.length === 2) {

      const [firstId, secondId] = flippedCards;

      const first = cards.find(c => c.id === firstId);
      const second = cards.find(c => c.id === secondId);

      setMoves(m => m + 1);

      if (first.pairId === second.pairId) {
        setMatchedCards(prev => [...prev, firstId, secondId]);
        setFlippedCards([]);
      } else {
        setTimeout(() => {
          setFlippedCards([]);
        }, 800);
      }

    }

  }, [flippedCards]);

  const handleFlip = (id) => {
    if (flippedCards.length < 2 && !flippedCards.includes(id)) {
      setFlippedCards(prev => [...prev, id]);
    }
  };

  const resetGame = () => {

    clearInterval(timerRef.current);
    timerRef.current = null;

    setCards(createCards(getPairs()));
    setFlippedCards([]);
    setMatchedCards([]);
    setMoves(0);
    setTime(0);

  };

  return (

   <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#0F172A] to-[#1E3A8A] p-4">

      
    <h1 className="text-5xl font-bold mb-6 flex items-center gap-3 animate-floating bg-gradient-to-r from-amber-100 via-amber-200 to-amber-800 bg-clip-text text-transparent">
      <GiCardJoker className="text-yellow-400"/>
      Memory Card
    </h1>

  <div className="flex gap-4 mb-6">
    
    <button
    onClick={()=>setDifficulty("easy")}
    className={`px-6 py-2 rounded-full border transition transform hover:scale-110
      ${difficulty === "easy"
        ? "bg-[#850541] text-white" : "bg-white/20 text-white hover:bg-white/30"}
      `}
    >
      ☺️ Easy
    </button>
    
    <button
    onClick={()=>setDifficulty("medium")}
    className={`px-6 py-2 rounded-full border transition transform hover:scale-110
      ${difficulty === "medium"
        ? "bg-[#850541] text-white" : "bg-white/20 text-white hover:bg-white/30"}
      `}
    >
      😃 Medium
    </button>
    
    <button
    onClick={()=>setDifficulty("hard")}
    className={`px-6 py-2 rounded-full border transition transform hover:scale-110
      ${difficulty === "hard"
        ? "bg-[#850541] text-white" : "bg-white/20 text-white hover:bg-white/30"}
      `}
    >
      🤯 Hard
    </button>
    
    
  </div>

      <ScoreBoard
        moves={moves}
        time={time}
        matchedCount={matchedCards.length/2}
        totalPairs={getPairs()}
        onReset={resetGame}
      />

      <div className="bg-white/10 p-6 rounded-2xl shadow-2xl">

        <GameBoard
          cards={cards}
          flippedCards={flippedCards}
          matchedCards={matchedCards}
          onFlip={handleFlip}
        />

      </div>

  </div>

  );
}
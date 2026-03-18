import React from "react";
import { FaClock, FaMousePointer, FaCheck, FaSyncAlt } from "react-icons/fa";

function ScoreBoard({ moves, time, matchedCount, totalPairs, onReset }) {

  const isGameComplete = matchedCount === totalPairs;

  const formatTime = (time) => {
  const minutes = Math.floor(time / 60);
  const seconds = (time % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}s`;
};

  return (
  <div className="text-center mb-6">
    
    <div className="grid grid-cols-3 gap-8 mb-4">
        
         <div className="bg-white/20 backdrop-blur-sm px-4 py-3 rounded-lg w-32">
          <p className="text-sm flex items-center justify-center gap-1">
            <FaClock /> waktu
            </p>
            <p className="text-2xl font-bold">{formatTime(time)}</p>
            </div>
            
         <div className="bg-white/20 backdrop-blur-sm px-4 py-3 rounded-lg w-32">
          <p className="text-sm flex items-center justify-center gap-1">
            <FaMousePointer /> Percobaan
            </p>
            <p className="text-2xl font-bold">{moves}</p>
            </div>
            
         <div className="bg-white/20 backdrop-blur-sm px-4 py-3 rounded-lg w-32">
          <p className="text-sm flex items-center justify-center gap-1">
            <FaCheck /> Ditemukan
            </p>
            <p className="text-2xl font-bold">{matchedCount}/{totalPairs}</p>
            </div>
    </div>
    
    
    {isGameComplete && (
        <button className="px-6 py-3 border-2 border-yellow-300 text-yellow-300 font-bold rounded-xl bg-transparent 
        backdrop-blur-sm transition duration-300 flex flex-col items-center gap-1 mb-3">
            <span className="text-lg">
                 🎉 Selamat! Kamu menyelesaikan permainan
            </span>
            
            <span className="text-sm">
                 dalam waktu {formatTime(time)} dengan {moves} percobaan
            </span>
        </button>
)}

<button
  onClick={onReset}
  className="px-6 py-2 bg-yellow-400 text-black font-bold rounded-full hover:bg-yellow-300 transform hover:scale-110 
  transition duration-200 hover:shadow-lg hover:shadow-yellow-300/70">
  {isGameComplete ? " ▶ Main Lagi" : "🔄 Acak Ulang"}
</button>

    </div>
  );
}

export default ScoreBoard;
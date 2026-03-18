import React from "react";
import { FaQuestion } from "react-icons/fa";

function Card({ card, isFlipped, isMatched, onFlip }) {

  const handleClick = () => {
    if (!isFlipped && !isMatched) {
      onFlip(card.id);
    }
  };

  const isOpen = isFlipped || isMatched;
  const IconComponent = card.icon;

const cardClass = `w-20 h-20 flex items-center justify-center text-3xl rounded-xl
cursor-pointer select-none transition-all duration-500 transform
[transform-style:preserve-3d]
${isOpen
  ? "bg-white rotate-y-180 shadow-[0_0_20px_rgba(59,130,246,0.9)]"
  : "bg-gradient-to-br from-pink-600 via-pink-700 to-pink-900 hover:scale-110 hover:shadow-[0_0_25px_rgba(59,130,246,1)]"}
${isMatched ? "ring-2 ring-green-400 opacity-70 shadow-[0_0_20px_rgba(34,197,94,0.9)]" : ""}
`;

  return (
    <div onClick={handleClick} className={cardClass}>
      {isOpen ? (
        <span className="animate-bounce-once">
          <IconComponent style={{ color: card.color }} />
        </span>
      ) : (
        <FaQuestion className="text-white/60 text-xl" />
      )}
    </div>
  );
}

export default Card;
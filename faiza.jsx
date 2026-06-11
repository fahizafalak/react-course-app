import React from "react";

const cards = [
  {
    name: "fahiza",
    border: "border-cyan-400",
    ring: "ring-cyan-400",
    button: "bg-cyan-400 hover:bg-cyan-500",
  },
  {
    name: "falak",
    border: "border-pink-500",
    ring: "ring-pink-500", 
    button: "bg-pink-500 hover:bg-pink-600",
  },
  {
    name: "Ravi",
    border: "border-green-400",
    ring: "ring-green-400",
    button: "bg-green-400 hover:bg-green-500",
  },
];

const Star = () => (
  <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
    <path d="M10 2l2.39 4.84L18 7.97l-4 3.9L15.18 18 10 14.77 4.82 18 6 11.87l-4-3.9 5.61-1.13L10 2z" />
  </svg>
);

const Card = ({ name, border, ring, button }) => (
  <div className={`w-40 bg-[#0f172a] rounded-xl border-2 ${border} p-4 flex-col items-center gap-3 shadow-lg`}>
    {/* Avatar */}
    <div className={`w-20 h-20 rounded-full ${ring} ring-4 flex items-center justify-center bg-[#1e293b]`}>
      <span className="text-3xl">👨‍💼</span>
    </div>
    
    {/* Name */}
    <h3 className="text-white font-semibold text-lg">{name}</h3>
    
    {/* Stars */}
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => <Star key={i} />)}
    </div>
    
    {/* Button */}
    <button className={`w-full py-2 rounded-md text-black font-medium ${button} transition`}>
      Connect
    </button>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="flex gap-6">
        {cards.map((card) => (
          <Card key={card.name} {...card} />
        ))}
      </div>
    </div>
  );
}
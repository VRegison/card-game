export default function Card({ card, onClick, isDisabled, isSelected }) {
   if (!card) return null;
 
   return (
     <div
       className={`
         w-40 h-60 border-2 rounded-2xl p-3 m-2 flex flex-col justify-between 
         items-center text-center shadow-lg bg-white transition-transform
         ${isDisabled ? "opacity-40 cursor-not-allowed" : "cursor-pointer hover:scale-105 hover:bg-yellow-100"}
         ${isSelected ? "scale-110 border-yellow-500 shadow-2xl" : ""}
       `}
       onClick={!isDisabled ? onClick : undefined}
     >
       {/* Imagem em losango */}
       <div className="w-20 h-20 overflow-hidden rotate-45 border-2 border-purple-500 mb-2">
         <img
           src={card.image}
           alt={card.name}
           className="-rotate-45 w-full h-full object-cover"
         />
       </div>
 
       {/* Nome */}
       <h3 className="font-bold text-sm text-purple-700">{card.name}</h3>
 
       {/* Descrição */}
       {card.description && (
         <p className="text-xs text-gray-600 italic px-2">{card.description}</p>
       )}
 
       {/* Barra de Vida */}
       <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden mt-1">
         <div
           className="h-full bg-green-500 transition-all"
           style={{ width: `${(card.hp / card.maxHp) * 100}%` }}
         ></div>
       </div>
 
       {/* Stats */}
       <div className="flex justify-around w-full text-xs mt-1">
         <span className="text-red-600 font-bold">⚔ {card.atk}</span>
         <span className="text-green-600 font-bold">❤️ {card.hp}</span>
       </div>
 
       {/* Habilidades */}
       {card.skills && (
         <div className="grid grid-cols-2 gap-1 mt-2 w-full">
           {card.skills.map((s, i) => (
             <button
               key={i}
               className="bg-purple-200 text-purple-700 text-xs rounded p-1 hover:bg-purple-300"
               onClick={(e) => {
                 e.stopPropagation(); // evita conflito com clique do card
                 onClick && onClick(s);
               }}
               disabled={isDisabled}
             >
               {s.name}
             </button>
           ))}
         </div>
       )}
     </div>
   );
 }
 
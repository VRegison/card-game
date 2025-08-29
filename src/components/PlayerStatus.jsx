export default function PlayerStatus({ name, life, cardsLeft }) {
   return (
     <div className="text-center m-4 p-3 rounded-xl bg-white shadow-md w-40 mx-auto">
       <p className="font-bold text-lg">{name}</p>
       <p className="text-red-600">❤️ Vida: {life}</p>
       <p className="text-blue-600">🃏 Cartas: {cardsLeft}</p>
     </div>
   );
 }
 
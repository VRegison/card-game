import Card from "./Card";

export default function Board({ playerCard, enemyCard }) {
  return (
    <div className="flex justify-center items-center gap-16 my-10">
      <div className="bg-red-200 rounded-xl p-4 w-40 h-48 flex justify-center items-center shadow-inner">
        {enemyCard ? <Card card={enemyCard} /> : <span className="text-gray-600">Vazio</span>}
      </div>
      <div className="bg-blue-200 rounded-xl p-4 w-40 h-48 flex justify-center items-center shadow-inner">
        {playerCard ? <Card card={playerCard} /> : <span className="text-gray-600">Vazio</span>}
      </div>
    </div>
  );
}

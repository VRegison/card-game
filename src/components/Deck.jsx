import Card from "./Card";

export default function Deck({ cards, onPlay, isDisabled }) {
  return (
    <div className="flex flex-wrap justify-center">
      {cards.map((card) => (
        <Card
          key={card.id}
          card={card}
          onClick={() => onPlay(card)}
          isDisabled={isDisabled}
        />
      ))}
    </div>
  );
}

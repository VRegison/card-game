// Bot joga sempre a primeira carta do deck
export const botPlay = (deck) => {
   if (deck.length === 0) return null;
   return deck[0];
 };
 
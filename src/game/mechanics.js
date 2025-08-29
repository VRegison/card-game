// Resolve batalha entre duas cartas
export const battle = (attacker, defender) => {
   const newDefenderHp = defender.hp - attacker.atk;
   const newAttackerHp = attacker.hp - defender.atk;
 
   return {
     attacker: { ...attacker, hp: newAttackerHp },
     defender: { ...defender, hp: newDefenderHp }
   };
 };
 
 // Dano direto no player
 export const directAttack = (player, dmg) => {
   return { ...player, life: player.life - dmg };
 };
 
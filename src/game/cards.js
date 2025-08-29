// src/game/cards.js
import ban from "../assets/images/personas/ban.png";
import cachorro from "../assets/images/personas/cachorro.png";
import dio from "../assets/images/personas/dio.png";
import goku from "../assets/images/personas/goku.png";
import guts from "../assets/images/personas/guts.png";
import kilua from "../assets/images/personas/kilua.png";
import king from "../assets/images/personas/king.png";
import mago from "../assets/images/personas/mago.png";
import meliodas from "../assets/images/personas/meliodas.png";

// Suas skills
const allSkills = [
  { name: "Bola de Fogo", dmg: 3 },
  { name: "Raio Congelante", dmg: 2 },
  { name: "Cura Divina", dmg: -2 }, // cura
  { name: "Escudo", dmg: 0 }, // defesa
  { name: "Investida", dmg: 3 },
  { name: "Veneno", dmg: 2 },
  { name: "Explosão Arcana", dmg: 4 },
];

function getRandomSkills() {
  const shuffled = [...allSkills].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 4);
}

export const createDeck = (owner) => {
  return [
    { id: `${owner}-1`, name: "Ban", atk: 3, hp: 4, spd: 3, image: ban, skills: getRandomSkills() },
    { id: `${owner}-2`, name: "Cachorro", atk: 2, hp: 5, spd: 2, image: cachorro, skills: getRandomSkills() },
    { id: `${owner}-3`, name: "Dio", atk: 4, hp: 3, spd: 5, image: dio, skills: getRandomSkills() },
    { id: `${owner}-4`, name: "Goku", atk: 5, hp: 4, spd: 6, image: goku, skills: getRandomSkills() },
    { id: `${owner}-5`, name: "Guts", atk: 6, hp: 5, spd: 2, image: guts, skills: getRandomSkills() },
    { id: `${owner}-6`, name: "Kilua", atk: 3, hp: 3, spd: 6, image: kilua, skills: getRandomSkills() },
    { id: `${owner}-7`, name: "King", atk: 4, hp: 4, spd: 3, image: king, skills: getRandomSkills() },
    { id: `${owner}-8`, name: "Mago", atk: 4, hp: 2, spd: 4, image: mago, skills: getRandomSkills() },
    { id: `${owner}-9`, name: "Meliodas", atk: 5, hp: 5, spd: 5, image: meliodas, skills: getRandomSkills() },
  ];
};

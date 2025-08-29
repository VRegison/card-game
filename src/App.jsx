import { useState } from "react";
import { createDeck } from "./game/cards"; // sua função de deck
import "./index.css";

export default function App() {
  const initialPlayer = { life: 10, deck: createDeck("player") };
  const initialEnemy = { life: 10, deck: createDeck("enemy") };

  const [player, setPlayer] = useState(initialPlayer);
  const [enemy, setEnemy] = useState(initialEnemy);

  const [playerCard, setPlayerCard] = useState(null);
  const [enemyCard, setEnemyCard] = useState(null);

  const [combatLog, setCombatLog] = useState([]);

  // Jogador escolhe carta
  const handlePlay = (card) => {
    if (playerCard) return; // só pode jogar uma por vez
    setPlayerCard({ ...card });
    setPlayer((prev) => ({
      ...prev,
      deck: prev.deck.filter((c) => c.id !== card.id),
    }));

    // Bot joga também
    if (enemy.deck.length > 0) {
      const chosen = enemy.deck[0];
      setEnemyCard({ ...chosen });
      setEnemy((prev) => ({
        ...prev,
        deck: prev.deck.filter((c) => c.id !== chosen.id),
      }));
    }

    // Limpa log para a rodada começar limpa
    setCombatLog([]);
  };

  // Jogador escolhe habilidade
  const handleSkill = (skill) => {
    if (!playerCard || !enemyCard) return;
  
    let log = [];
  
    // Escolhe habilidade do inimigo
    const enemySkill =
      enemyCard.skills[Math.floor(Math.random() * enemyCard.skills.length)];
  
    // Checa quem ataca primeiro pela velocidade (spd)
    const playerFirst = playerCard.spd >= enemyCard.spd;
  
    const doAttack = (attacker, defender, skill, owner, setDefender, setOwnerLife, loseMessage) => {
      let newHp = defender.hp - skill.dmg;
      log.push(`${owner} usou ${skill.name} causando ${skill.dmg} de dano`);
  
      if (newHp <= 0) {
        // dono do defensor perde vida total
        setOwnerLife((prev) => ({ ...prev, life: prev.life - 2.5 }));
        log.push(loseMessage);
        // remove cartas
        if (owner === "🧑 Jogador") {
          setEnemyCard(null);
          setPlayerCard(null);
        } else {
          setPlayerCard(null);
          setEnemyCard(null);
        }
        return true; // morreu
      }
  
      // Atualiza HP da carta
      setDefender((prev) => ({ ...prev, hp: newHp }));
      return false;
    };
  
    if (playerFirst) {
      // Jogador ataca primeiro
      const dead = doAttack(
        playerCard,
        enemyCard,
        skill,
        "🧑 Jogador",
        setEnemyCard,
        setEnemy,
        "🤖 Inimigo perdeu a carta!"
      );
      if (!dead) {
        setTimeout(() => {
          doAttack(
            enemyCard,
            playerCard,
            enemySkill,
            "🤖 Inimigo",
            setPlayerCard,
            setPlayer,
            "🧑 Jogador perdeu a carta!"
          );
          setCombatLog((prev) => [...prev, ...log]);
        }, 1000);
      } else {
        setCombatLog((prev) => [...prev, ...log]);
      }
    } else {
      // Inimigo ataca primeiro
      const dead = doAttack(
        enemyCard,
        playerCard,
        enemySkill,
        "🤖 Inimigo",
        setPlayerCard,
        setPlayer,
        "🧑 Jogador perdeu a carta!"
      );
      if (!dead) {
        setTimeout(() => {
          doAttack(
            playerCard,
            enemyCard,
            skill,
            "🧑 Jogador",
            setEnemyCard,
            setEnemy,
            "🤖 Inimigo perdeu a carta!"
          );
          setCombatLog((prev) => [...prev, ...log]);
        }, 1000);
      } else {
        setCombatLog((prev) => [...prev, ...log]);
      }
    }
  };
  

  // Reinicia jogo
  const resetGame = () => {
    setPlayer(initialPlayer);
    setEnemy(initialEnemy);
    setPlayerCard(null);
    setEnemyCard(null);
    setCombatLog([]);
  };

  return (
    <div className="game-wrapper">
      {/* Log de Combate na esquerda */}
      {combatLog.length > 0 && (
        <div className="combat-log">
          <h3>📜 Log de Combate</h3>
          {combatLog.map((l, i) => (
            <p key={i}>{l}</p>
          ))}
        </div>
      )}
  
      {/* Conteúdo principal do jogo */}
      <div className="game-container">
        <h1>⚔️ Magic Simplificado</h1>
  
        {/* Status inimigo */}
        <div className="status">
          <p><b>Inimigo</b></p>
          <p>❤️ Vida: {enemy.life}</p>
          <p>🃏 Cartas: {enemy.deck.length}</p>
        </div>
  
        {/* Deck inimigo (cartas viradas) */}
        <div className="deck">
          {enemy.deck.map((c) => (
            <div key={c.id} className="card-back"></div>
          ))}
        </div>
  
        {/* Tabuleiro */}
        <div className="board">
          {/* Carta inimiga em cima */}
          <div className="enemy-area">
            {enemyCard && (
              <div className="card selected">
                <h3>{enemyCard.name}</h3>
                <img className="card-img" src={enemyCard.image} alt={enemyCard.name} />
                <div className="stats">
                  <span className="atk">⚔ {enemyCard.atk}</span>
                  <span className="hp">❤️ {enemyCard.hp}</span>
                  <span className="spd">⚡ {enemyCard.spd}</span>
                </div>
              </div>
            )}
          </div>

          {/* Carta do jogador embaixo + habilidades à direita */}
          <div className="player-area">
            {playerCard && (
              <div className="card-and-skills">
                {/* Card */}
                <div className="card selected">
                  <h3>{playerCard.name}</h3>
                  <img className="card-img" src={playerCard.image} alt={playerCard.name} />
                  <div className="stats">
                    <span className="atk">⚔ {playerCard.atk}</span>
                    <span className="hp">❤️ {playerCard.hp}</span>
                    <span className="spd">⚡ {playerCard.spd}</span>
                  </div>
                </div>

                {/* Habilidades ao lado direito */}
                <div className="skills">
                  {playerCard.skills.map((s, i) => (
                    <button key={i} onClick={() => handleSkill(s)}>
                      {s.name} ({s.dmg})
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
  
        {/* Status jogador */}
        <div className="status">
          <p><b>Jogador</b></p>
          <p>❤️ Vida: {player.life}</p>
          <p>🃏 Cartas: {player.deck.length}</p>
        </div>
  
        {/* Deck jogador */}
        <div className="deck">
          {player.deck.map((c) => (
            <div
              key={c.id}
              className="card"
              onClick={() => handlePlay(c)}
            >
              <h3>{c.name}</h3>
              <img className="card-img" src={c.image} alt={c.name} />
              <div className="stats">
                <span className="atk">⚔ {c.atk}</span>
                <span className="hp">❤️ {c.hp}</span>
              </div>
            </div>
          ))}
        </div>
  
        {/* Botão reiniciar */}
        <button onClick={resetGame} className="end-turn-btn">
          Reiniciar Jogo
        </button>
      </div>
    </div>
  );
}

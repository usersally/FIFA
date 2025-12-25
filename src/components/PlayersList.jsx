import Player from './player';
import players from '../players';

function PlayerList() {
  return (
    <div>
      {players.map((player) => (
        <Player 
          key={player.id}  
          id={player.id}
          name={player.name}
          role={player.role}
          personality={player.personality}
          image={player.image}
        />
      ))}
    </div>
  );
}
export default PlayerList;



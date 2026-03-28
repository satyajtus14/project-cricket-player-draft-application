import React from 'react';
import Cards from '../UI/Cards';


const AvailablePlayers = ({players,setCoin,coin,selectedPlayers,setSelectedPlayer}) => {
    console.log(players, "players");
    return (
    <div>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>

     {
        players.map((player,ind) => {
            console.log(player)
            return ( 
             <Cards key={ind} player={player} setCoin={setCoin} coin={coin} selectedPlayers={selectedPlayers} setSelectedPlayer={setSelectedPlayer}/>
            )
        })
     }

     
      </div>  
    </div>
    );
};

export default AvailablePlayers;
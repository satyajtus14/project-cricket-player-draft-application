import React from 'react';
import { MdDelete } from "react-icons/md";
import { FaUser } from "react-icons/fa";
import SelectedCards from '../SelectedCards/SelectedCards';

const SelectedPlayer = ({selectedPlayers,setSelectedPlayer,setCoin,coin}) => {
    
    console.log(selectedPlayers);

    const handleDeleteSelectedPlayer = (player)=>{
      
     const filterPlayerDelete = selectedPlayers.filter(selectedPlayer => selectedPlayer.playerName != player.playerName)
       
     console.log(filterPlayerDelete)
     setSelectedPlayer(filterPlayerDelete);
     setCoin(coin + player.price);
    };

    return (
    <div >
        <div className='space-y-5'>
            {
                selectedPlayers.length === 0 ? 
                <div className='flex items-center justify-center flex-col h-96'> 

                 <h2 className='font-semibold text-2xl'>No Players selected Yet</h2>
                 <p>Go to Available tab to select players</p>
                 </div>    
                
                :
                selectedPlayers.map((player,ind) => {
                    return (
                   <SelectedCards key={ind} player={player} handleDeleteSelectedPlayer={handleDeleteSelectedPlayer}/>
                    
                );

                })
            }
        </div>

     </div> 
    );
};

export default SelectedPlayer;
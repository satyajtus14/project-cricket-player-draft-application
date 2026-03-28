import React from 'react';

import { MdDelete } from "react-icons/md";
import { FaUser } from "react-icons/fa"; 

const SelectedCards = ({player,handleDeleteSelectedPlayer}) => {
    return (
        <div className='flex justify-between items-center gap-6 p-10 rounded-2xl border'>
                       
        <div className='flex items-center gap-6'>
            <img src={player.playerImage} alt={player.playerName} className="w-auto h-20 object-cover rounded-md border"/>
            <div>
             <h2 className='flex items-center gap-2 text-center font-semibold text-xl'> <FaUser /> {player.playerName}</h2>
             <p>{player.playerType}</p>
            </div>
        </div>
           <button className='btn text-red-500' onClick={()=> handleDeleteSelectedPlayer(player)}> 
            <MdDelete/>
           </button>
    </div>
    );
};

export default SelectedCards;
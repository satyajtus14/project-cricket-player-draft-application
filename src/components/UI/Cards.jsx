import React, { useState } from 'react';
import { FaUser,FaFlag  } from "react-icons/fa";
import { ToastContainer, toast } from 'react-toastify';


const Cards = ({player,setCoin,coin,selectedPlayers,setSelectedPlayer}) => {
   const [isSelected,SetIsSelected] = useState(false)

   const handleChoosePlayer = () =>{
    const playerPrice = player.price;
  
    let newCoin = coin - playerPrice;
    if(newCoin >= 0){
      setCoin(coin - playerPrice)
    } else {
      toast.error('Not Enough coin to purchase player')
      return;
    }
     
    toast.success(`${player.playerName} is selected`);
      SetIsSelected(true) ;
      setSelectedPlayer([...selectedPlayers,player])
   };

    return (
        <div>
        <div className="card bg-base-100 w-96 border-2 border-gray-300 shadow-sm  rounded-3xl mt-3">
        <figure>
          <img
            src={player.playerImage}
            alt="" className='w-full aspect-4/3 object-cover rounded-3xl p-4 border-2 border-gray-300 shadow-sm' />
        </figure>
        <div className="card-body">
          <h2 className="card-title"><FaUser />{player.playerName}</h2>
          <div className='flex justify-between gap-2 items-center'>
          <div className='flex gap-2 items-center'>
          <FaFlag />
          <p>{player.playerCountry}</p>
          </div>
          <div >
          <button className='btn btn-outline'>{player.playerType}</button>
          </div>
          </div>

          <div className='divider'></div>
           <h2 className='font-bold'>Rating: ({player.rating})</h2>
           <div className='flex justify-between gap-6 items-center font-bold'>
            <p>{player.battingStyle}</p>
            <p className='text-right'>{player.bowlingStyle}</p>
           </div>

          <div className="card-actions justify-between items-center">
            <p className='font-semibold'>Price: {player.price}</p>

            <button onClick={handleChoosePlayer} disabled={isSelected ? true : false} className="btn btn-outline">{isSelected === true ? "Selected" :"Choose Player"}</button>
          </div>
        </div>
      </div>
        </div>
    );
};

export default Cards;
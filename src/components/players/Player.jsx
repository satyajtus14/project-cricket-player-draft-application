import React, { use, useState } from 'react';
import AvailablePlayers from '../AvailablePlayers/AvailablePlayers';
import SelectedPlayer from '../Selectedplayer/Selectedplayer';



const Player = ({playerPromise,setCoin,coin}) => {
  console.log(playerPromise);


    const player = use(playerPromise);
    console.log(player)

    const [selectedType,setSelectedType] = useState('Available');

    const[selectedPlayers,setSelectedPlayer] = useState([])

    return (
        <div className='container mx-auto my-15'>
            <div className='flex justify-between items-center mb-5'>
        
                    {selectedType === "Available" ? 
                        <h2 className='font-bold text-2xl'>Available Players</h2> : <h2 className='font-bold text-2xl'>Selected Players({selectedPlayers.length}/{player.length})</h2>}
                
              


                <div className='flex gap-3'>
                <button onClick={()=> setSelectedType("Available")} className={`btn ${selectedType === 'Available' ? "bg-[#E7FE29] btn-outline" : "btn btn-outline"} text-black rounded-r-none rounded-l-xl`}>Available</button>
                <button onClick={()=> setSelectedType("Selected")} className={`btn ${selectedType === 'Selected' ? "bg-[#E7FE29] btn-outline" : "btn btn-outline"} text-black rounded-l-none rounded-r-xl`}>Selected({selectedPlayers.length})</button>
                </div>
            </div>
             
             {
                selectedType === "Available" ? (
              <AvailablePlayers players={player} setCoin={setCoin} coin={coin} setSelectedPlayer={setSelectedPlayer} selectedPlayers={selectedPlayers}/>) : ( 
              <SelectedPlayer selectedPlayers={selectedPlayers} setSelectedPlayer={setSelectedPlayer} setCoin={setCoin} coin={coin}/>
          
              )
             }
            
        </div>
    );
};

export default Player;
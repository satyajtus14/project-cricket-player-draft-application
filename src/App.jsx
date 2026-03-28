
import { Suspense, useState } from 'react';
import './App.css';
import Banner from './components/Homepage/banner/Banner';
import Navbar from './components/navbar/Navbar';
import Player from './components/players/Player';

const fetchPlayer = async() => {
  const res = await fetch("/data.json");
  const data = await res.json();
  return data;
}



function App() {
  
  const playerPromise = fetchPlayer();
  const [coin, setCoin] = useState(500000);


  return (
    <>
    <Navbar coin={coin}/>
    <Banner/>
    <Suspense fallback={<span className="loading loading-dots loading-xl"></span>}>
  <Player playerPromise={playerPromise} setCoin={setCoin} coin={coin}/>

    </Suspense>
    </>
  )
}

export default App

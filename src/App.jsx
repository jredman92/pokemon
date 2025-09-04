import { useState } from "react";
import "./App.css";

function App() {
   const [pokemon, setPokemon] = useState(null);

   const fetchPokemon = async () => {
      try {
         const id = Math.floor(Math.random() * 898) + 1;
         const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
         const data = await res.json();
         setPokemon(data.sprites.front_default);
      } catch (err) {
         console.error(err);
      }
   };

   return (
      <>
         <div className="pokemon">
            <button onClick={fetchPokemon}>Get Pokemon</button>
            {pokemon && (
               <img
                  src={pokemon}
                  alt="Random Pokémon"
                  className="pokemon-img"
               />
            )}
         </div>
      </>
   );
}

export default App;

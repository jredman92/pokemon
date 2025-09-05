import { useState } from "react";
import "./App.css";

function App() {
   const [pokemon, setPokemon] = useState(null);
   const [borderColor, setBorderColor] = useState("#646cff");

   const fetchPokemon = async () => {
      try {
         const id = Math.floor(Math.random() * 898) + 1;
         const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
         const data = await res.json();
         setPokemon({
            name: data.name,
            image: data.sprites.front_default,
            stats: data.stats,
            abilities: data.abilities,
            types: data.types,
         });

         const randomColor = `#${Math.floor(Math.random() * 16777215).toString(16)}`;
         setBorderColor(randomColor);
      } catch (err) {
         console.error(err);
      }
   };

   return (
      <div className="pokemon-container">
         <button onClick={fetchPokemon}>Get Pokemon</button>

         {pokemon && (
            <>
               <h2>{pokemon.name}</h2> {pokemon.types.map((t) => t.type.name).join(", ")}
               <div
                  className="pokemon-info"
                  style={{ border: `2px solid ${borderColor}` }}
               >
                  <div className="image">
                     <img
                        src={pokemon.image}
                        className="pokemon-img"
                     />
                  </div>
                  {/* top-right left blank */}
                  <div className="abilities">
                     <h3>Abilities</h3>
                     <ul>
                        {pokemon.abilities.map((a) => (
                           <li key={a.ability.name}>{a.ability.name}</li>
                        ))}
                     </ul>
                  </div>
                  <div className="stats">
                     <h3>Stats</h3>
                     <ul>
                        {pokemon.stats.map((s) => (
                           <li key={s.stat.name}>
                              {s.stat.name}: {s.base_stat}
                           </li>
                        ))}
                     </ul>
                  </div>
               </div>
            </>
         )}
      </div>
   );
}

export default App;

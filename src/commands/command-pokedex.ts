import { State } from "../types/repl-state.js";

export async function commandPokedex(state: State) {
    const pokedex = Object.keys(state.pokedex);

    if (pokedex.length === 0) {
        console.log("You haven't caught any Pokémon's yet");
    }
    
    console.log("Your Pokedex:");
    
    for (const pokemon of pokedex) {
        console.log(`- ${pokemon}`);
    }
}

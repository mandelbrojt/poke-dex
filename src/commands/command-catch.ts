import { State } from "../types/repl-state.js";
import { tryCatch } from "../utils/catch-chance.js";

export async function commandCatch(state: State, ...args: string[]) {
    const pokemonName = args[0];
    
    console.log(`Throwing a Pokeball at ${pokemonName}...`);
    
    const pokemonData = await state.api.fetchPokemon(pokemonName);

    if (tryCatch(pokemonData.base_experience)) {
        console.log(`${pokemonData.name} was caught!`);
        // Add catched Pokemon to the Pokedex
        state.pokedex[pokemonName] = pokemonData;
    } else {
        console.log(`${pokemonData.name} escaped!`);
    }
}

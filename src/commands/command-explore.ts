import { State } from "../types/repl-state.js";

export async function commandExplore(state: State, ...args: string[]) {
    if (args.length !== 1) {
        throw new Error("You must provide a valid location name (use hyphens instead of spaces for area names)");
    }
    
    const locationName = args[0];
    const locationData = await state.api.fetchLocation(locationName);
    
    console.log(`Exploring ${locationData.name}...`);
    console.log("Found Pokemon:");

    for (const encounter of locationData.pokemon_encounters) {
        console.log(`- ${encounter.pokemon.name}`);
    }
}
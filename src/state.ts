import { createInterface } from "readline";
import { getCommands } from "./commands/get-commands.js";
import { PokeAPI } from "./api/poke-api.js";


export function initState(cacheIntervalMS: number) {
    const readLine = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > "
    });

    return {
        readline: readLine,
        commands: getCommands(),
        api: new PokeAPI(cacheIntervalMS),
        nextLocationsURL: "",
        prevLocationsURL: "",
        pokedex: {},
    }
}

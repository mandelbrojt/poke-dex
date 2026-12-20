import { createInterface } from "readline";
import { getCommands } from "./commands/get-commands.js";
import { PokeAPI } from "./classes/poke-api.js";


export function initState() {
    const readLine = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > "
    });

    return {
        readline: readLine,
        commands: getCommands(),
        api: new PokeAPI(300_000),
        nextLocationsURL: "",
        prevLocationsURL: "",
    }
}
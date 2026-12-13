import { type CLICommand } from "./command.js";


export function commandHelp(commands: Record<string, CLICommand>): void {
    console.log("Welcome to the Pokedex!");
    console.log("Usage:\n");
    for (let commandName in commands) {
        console.log(`${commandName}: ${commands[commandName].description}`);
    }
};
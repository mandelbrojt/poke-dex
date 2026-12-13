import { CLICommand } from "./command.js";
import { commandExit } from "./commandExit.js";
import { commandHelp } from "./commandHelp.js";

export function getCommands(): Record<string, CLICommand> {
    return {
        exit: {
            name: "exit",
            description: "Exit the Pokedex",
            callback: commandExit,
        },
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
        }
        // can add more commands here
    };
}
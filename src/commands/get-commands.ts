import { commandExit } from "./command-exit.js";
import { commandHelp } from "./command-help.js";
import { commandMap } from "./command-map.js"

import type { CLICommand } from "../state.js";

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
        },
        map: {
            name: "map",
            description: "List location areas in the Pokemon world",
            callback: commandMap,
        }
        // can add more commands here
    };
}
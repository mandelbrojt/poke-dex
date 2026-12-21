import { commandExit } from "./command-exit.js";
import { commandHelp } from "./command-help.js";
import { commandMapForward, commandMapBack } from "./command-map.js";
import { commandExplore } from "./command-explore.js";
import { commandCatch } from "./command-catch.js";
import { commandInspect } from "./command-inspect.js";
import { commandPokedex } from "./command-pokedex.js";


import type { CLICommand } from "../types/cli-command.js";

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
            description: "Get the next page of locations",
            callback: commandMapForward,
        },
        mapb: {
            name: "mapb",
            description: "Get the previous page of locations",
            callback: commandMapBack,
        },
        explore: {
            name: "explore",
            description: "Display a list of all Pokémon in a given area",
            callback: commandExplore,
        },
        catch: {
            name: "catch",
            description: "Catch a Pokémon",
            callback: commandCatch,
        },
        inspect: {
            name: "inspect",
            description: "Display name, height, weight, stats and types of a Pokémon",
            callback: commandInspect,
        },
        pokedex: {
            name: "pokedex",
            description: "Display all Pokémon you have caught",
            callback: commandPokedex,
        },
        // can add more commands here
    };
}

import type { Interface } from "node:readline";
import type { CLICommand } from "./cli-command.js";
import { PokeAPI } from "../api/poke-api.js";
import { Pokemon } from "./pokemon.js";

export type State = {
    readline: Interface;
    commands: Record<string, CLICommand>;
    api: PokeAPI;
    nextLocationsURL: string;
    prevLocationsURL: string;
    pokedex: Record<string, Pokemon>;
}
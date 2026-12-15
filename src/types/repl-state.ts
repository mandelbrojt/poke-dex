import type { Interface } from "node:readline";
import type { CLICommand } from "./cli-command.js";
import { PokeAPI } from "../classes/poke-api.js";

export type State = {
    readline: Interface;
    commands: Record<string, CLICommand>;
    api: PokeAPI;
    nextLocationsURL: string;
    prevLocationsURL: string;
}
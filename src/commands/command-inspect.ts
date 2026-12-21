import { State } from "../types/repl-state.js";

export async function commandInspect(state: State, ...args: string[]) {
  const pokemonName = args[0];
  const isInPokedex = Object.hasOwn(state.pokedex, pokemonName);

  if (!isInPokedex) {
    console.log("you have not caught that pokemon");
  }

  const pokemon = state.pokedex[pokemonName];

  console.log(`Name: ${pokemon.name}`);
  console.log(`Height: ${pokemon.height ?? "Not Available"}`);
  console.log(`Weight: ${pokemon.weight ?? "Not Available"}`);
  console.log("Stats:");

  for (const stat of pokemon.stats) {
    console.log(`- ${stat.stat.name}: ${stat.base_stat}`);
  }
  
  console.log("Types:");
  
  for (const type of pokemon.types) {
    console.log(`- ${type.type.name}`);
  }
}

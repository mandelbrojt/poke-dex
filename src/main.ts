import { startREPL } from "./repl.js";
import { initState } from "./state.js";


async function main() {
  const state = initState(300_000);
  await startREPL(state);
}


main();

import type { State } from "./types/repl-state.js";
import { cleanInput } from "./utils/clean-input.js";


export async function startREPL(state: State) {
  state.readline.prompt();
  
  state.readline.on("line", async (input: string) => {
    const inputWords: string[] = cleanInput(input);
    
    if (inputWords.length === 0) {
      state.readline.prompt();
      return;
    }

    const commandName = inputWords[0];
    const command = state.commands[commandName];
    const args = inputWords.slice(1);

    if (!command) {
      console.log(`Unknown command: "${commandName}". Type "help" for a list of commands.`);
      state.readline.prompt();
      return;
    }

    try {
      await command.callback(state, ...args);
    } catch (error) {
      console.log((error as Error).message);
    }
    
    state.readline.prompt();
  })
}


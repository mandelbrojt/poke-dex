import type { State } from "./state.js";
import { cleanInput } from "./utils/clean-input.js";


export function startREPL(state: State) {
  state.readline.prompt();
  
  state.readline.on("line", async (input: string) => {
    const inputWords: string[] = cleanInput(input);
    
    if (inputWords.length === 0) {
      state.readline.prompt();
      return;
    }

    const commandName = inputWords[0];
    const command = state.commands[commandName];

    if (!command) {
      console.log(`Unknown command: "${commandName}". Type "help" for a list of commands.`);
      state.readline.prompt();
      return;
    }

    try {
      command.callback(state);
    } catch (error) {
      console.log(error);
    }
    
    state.readline.prompt();
  })
}


import { createInterface } from "node:readline";
import { cleanInput } from "./utils/cleanInput.js";
import { getCommands } from "./commands/getCommands.js";


export function startREPL() {
  const readline = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > "
  });

  readline.prompt();

  readline.on("line", (line: string) => {
    if (line.length === 0) {
      readline.prompt();
    }

    const availableCommands = getCommands();
    const parsedInput: string[] = cleanInput(line);

    try {
      const command = availableCommands[parsedInput[0]];
      command.callback(availableCommands)
    } catch (error) {
      console.log("Unknown command")
    }
    
    readline.prompt();

  })
}


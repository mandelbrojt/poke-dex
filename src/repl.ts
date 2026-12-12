import { createInterface } from "node:readline";

export function cleanInput(input: string): string[] {
  if (input.length === 0) {
    return [""];
  }

  const splittedInput = input.split(" ");
  const filteredInput = splittedInput.filter((word: string): boolean => word !== "");

  return filteredInput.map((word) => word.toLowerCase());
}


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

    const parsedInput: string[] = cleanInput(line);
    console.log(`Your command was: ${parsedInput[0]}`);
    readline.prompt();

  })
}


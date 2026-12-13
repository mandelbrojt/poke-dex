export function cleanInput(input: string): string[] {
    if (input.length === 0) {
        return [""];
    }

    const splittedInput = input.split(" ");
    const filteredInput = splittedInput.filter((word: string): boolean => word !== "");

    return filteredInput.map((word) => word.toLowerCase());
}
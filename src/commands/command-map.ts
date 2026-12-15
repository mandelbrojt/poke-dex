import type { State } from "../state.js";

export async function commandMap(state: State): Promise<T> {
    const url = 'https://pokeapi.co/api/v2/location-area/';
    const options = {method: 'GET'};

    try {
        const response = await fetch(url, options);
        const data = await response.json()
    } catch (error) {
        console.error(error);
    }

}
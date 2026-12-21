import type { ShallowLocations } from "../types/shallow-locations.js";
import type { Location } from "../types/location.js";
import { Cache } from "../cache/pokecache.js";
import { Pokemon } from "../types/pokemon.js";


export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2";
    private cache: Cache;

    constructor(cacheIntervalMS: number) {
        this.cache = new Cache(cacheIntervalMS);
    }


    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        const url = pageURL || `${PokeAPI.baseURL}/location-area`;

        const cachedLocations = this.cache.get<ShallowLocations>(url);

        // Check the cache before fetching locations
        if (cachedLocations) {
            return cachedLocations;
        }

        try {
            const resp = await fetch(url);

            if (!resp.ok) {
                throw new Error(`${resp.status} ${resp.statusText}`);
            }

            const locations: ShallowLocations = await resp.json();

            // Cache fetched locations
            this.cache.add(url, locations);

            return locations;
        } catch (e) {
            throw new Error(`Error fetching locations: ${(e as Error).message}`);
        }
    }


    async fetchLocation(locationName: string): Promise<Location> {
        const url = `${PokeAPI.baseURL}/location-area/${locationName}`;

        const cachedLocation = this.cache.get<Location>(url);

        // Check the cache before fetching the location
        if (cachedLocation) {
            return cachedLocation;
        }

        try {
            const resp = await fetch(url);

            if (!resp.ok) {
                throw new Error(`${resp.status} ${resp.statusText}`);
            }

            const location: Location = await resp.json();

            // Cache fetched location
            this.cache.add(url, location);

            return location;
        } catch (e) {
            throw new Error(
                `Error fetching location '${locationName}': ${(e as Error).message}`,
            );
        }
    }


    async fetchPokemon(pokemonName: string) {
        const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;

        try {
            const resp = await fetch(url);

            if (!resp.ok) {
                throw new Error(`${resp.status} ${resp.statusText}`);
            }

            const pokemon: Pokemon = await resp.json();
            return pokemon;
        } catch (e) {
            throw new Error(
                `Error fetching Pokemon '${pokemonName}: ${(e as Error).message}`,
            );
        }
    }

    closeCache() {
        this.cache.stopReapLoop();
    }
}

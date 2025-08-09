import { initDogs } from "./dogs.js";
import { initAnime } from "./anime.js";
import { initBored } from "./bored.js";

initDogs("dog-list", "dog-search");
initAnime("anime-list", "anime-search");
initBored("bored-list","bored-search", 30);

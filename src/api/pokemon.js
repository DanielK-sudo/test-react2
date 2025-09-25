import axios from "axios";

export const fetchPokemons = async ({
  pageParam = "https://pokeapi.co/api/v2/pokemon?limit=20",
}) => {
  const res = await axios.get(pageParam);
  return {
    results: res.data.results,
    next: res.data.next,
  };
};

export const fetchPokemonDetails = async (url) => {
  const res = await axios.get(url);
  return res.data;
};

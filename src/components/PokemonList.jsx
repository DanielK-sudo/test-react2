import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchPokemons, fetchPokemonDetails } from "../api/pokemon";
import { useEffect, useState } from "react";
import { Button, Card, List, Spin } from "antd";
import InfiniteScroll from "react-infinite-scroll-component";
import { usePokemonStore } from "../store/usePokemonStore";

export default function PokemonList() {
  const { catchPokemon } = usePokemonStore();
  const [details, setDetails] = useState({});

  const { data, fetchNextPage, hasNextPage, isLoading } = useInfiniteQuery({
    queryKey: ["pokemons"],
    queryFn: fetchPokemons,
    getNextPageParam: (lastPage) => lastPage.next || undefined,
  });

  useEffect(() => {
    if (data) {
      data.pages.forEach((page) => {
        page.results.forEach(async (p) => {
          if (!details[p.name]) {
            const d = await fetchPokemonDetails(p.url);
            setDetails((prev) => ({ ...prev, [p.name]: d }));
          }
        });
      });
    }
  }, [data]);

  if (isLoading) return <Spin />;

  const pokemons = data.pages.flatMap((p) => p.results);

  return (
    <InfiniteScroll
      dataLength={pokemons.length}
      next={fetchNextPage}
      hasMore={!!hasNextPage}
      loader={<Spin />}
    >
      <List
        grid={{ gutter: 16, column: 4 }}
        dataSource={pokemons}
        renderItem={(item) => (
          <List.Item>
            <Card
              title={item.name.toUpperCase()}
              cover={
                details[item.name] ? (
                  <img
                    alt={item.name}
                    src={details[item.name].sprites.front_default}
                  />
                ) : (
                  <Spin />
                )
              }
              actions={[
                <Button onClick={() => catchPokemon(details[item.name])}>
                  Поймать
                </Button>,
              ]}
            />
          </List.Item>
        )}
      />
    </InfiniteScroll>
  );
}

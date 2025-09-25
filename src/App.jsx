import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import PokemonList from "./components/PokemonList";
import Arena from "./components/Arena";
import "./App.css";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="app-container">
        <div className="header-arena">
          <h1>Pokemon App</h1>
          <Arena />
        </div>
        <PokemonList />
      </div>
    </QueryClientProvider>
  );
}

import { Select, Card } from "antd";
import { useState } from "react";
import { usePokemonStore } from "../store/usePokemonStore";

export default function Arena() {
  const { caught } = usePokemonStore();
  const [first, setFirst] = useState(null);
  const [second, setSecond] = useState(null);

  const getWinner = () => {
    if (!first || !second || !first.stats || !second.stats) return null;
    const total1 = first.stats.reduce((a, s) => a + s.base_stat, 0);
    const total2 = second.stats.reduce((a, s) => a + s.base_stat, 0);
    return total1 > total2 ? first.name : second.name;
  };

  return (
    <Card title="Боевая Арена" className="arena-card">
      <div className="arena-selects">
        <Select
          style={{ width: 200 }}
          placeholder="Выберите первого"
          options={caught.map((p) => ({ value: p.name, label: p.name }))}
          onChange={(val) => setFirst(caught.find((p) => p.name === val))}
        />
        <Select
          style={{ width: 200 }}
          placeholder="Выберите второго"
          options={caught.map((p) => ({ value: p.name, label: p.name }))}
          onChange={(val) => setSecond(caught.find((p) => p.name === val))}
        />
      </div>
      {first && second && (
        <div className="arena-winner">Победитель: {getWinner()}</div>
      )}
    </Card>
  );
}

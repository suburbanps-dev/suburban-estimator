import { useState, useMemo } from "react";

export default function App() {
  const [sqft, setSqft] = useState(1500);
  const [rate, setRate] = useState(4);
  const [condition, setCondition] = useState(1);
  const [tier, setTier] = useState("better");

  const tierMultiplier = useMemo(() => {
    if (tier === "good") return 1;
    if (tier === "better") return 1.3;
    if (tier === "best") return 1.8;
    return 1;
  }, [tier]);

  const total = useMemo(() => {
    return sqft * rate * condition * tierMultiplier;
  }, [sqft, rate, condition, tierMultiplier]);

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>Suburban Painting Estimator</h1>

      <div>
        <p>Square Feet</p>
        <input
          value={sqft}
          onChange={(e) => setSqft(Number(e.target.value))}
        />
      </div>

      <div>
        <p>Base Rate</p>
        <input
          value={rate}
          onChange={(e) => setRate(Number(e.target.value))}
        />
      </div>

      <div>
        <p>Condition</p>
        <input
          value={condition}
          onChange={(e) => setCondition(Number(e.target.value))}
        />
      </div>

      <div style={{ marginTop: 10 }}>
        <button onClick={() => setTier("good")}>Good</button>
        <button onClick={() => setTier("better")}>Better</button>
        <button onClick={() => setTier("best")}>Best</button>
      </div>

      <h2 style={{ marginTop: 20 }}>
        Total Estimate: ${total.toFixed(0)}
      </h2>
    </div>
  );
}
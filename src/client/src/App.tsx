import { useState } from "react";
import "./App.css";

interface CounterButtonProps {
  label: string;
  onClick: () => void;
}

const CounterButton: React.FC<CounterButtonProps> = ({ label, onClick }) => {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "0.5rem 1rem",
        fontSize: "1rem",
        border: "2px solid #61dafb",
        background: "white",
        cursor: "pointer",
        borderRadius: "4px",
        transition: "all 0.2s",
      }}
    >
      {label}
    </button>
  );
};

const App: React.FC = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="App">
      <h1>Vite + React + TS Counter</h1>

      <p>
        You clicked <strong>{count}</strong> times
      </p>

      <div className="buttons">
        <CounterButton label="Increase" onClick={() => setCount(count + 1)} />
        <CounterButton label="Decrease" onClick={() => setCount(count - 1)} />
        <CounterButton label="Reset" onClick={() => setCount(0)} />
      </div>

      <hr />

      <p>HTML stuff works too:</p>
      <ul>
        <li>Bold text</li>
        <li>
          <em>Italic text</em>
        </li>
        <li>
          Links:{" "}
          <a href="https://vitejs.dev" target="_blank">
            Vite Docs
          </a>
        </li>
      </ul>
    </div>
  );
};

export default App;

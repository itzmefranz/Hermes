import { useState } from "react";

// we need to import this so the effect gets applied.
import "./App.css";

// this is the main component of your site
const App: React.FC = () => {
  // this function body executes per render.
  // rerendering happens on state changes.

  // what happens in a re-render is this function executes again, react checks of the return value of this function, and react will change the actual DOM (the elements in HTML) based on what's changed, what's new, what exists now, whatever is changed
  // rerendering does NOT recreate the DOM, but it recreates the VDOM, think of it as telling react what's changed by building the site again, without actually doing it in real dom.

  // no pain for .innerText and .appendChild(), we just need to tell react what's added or removed by returning the VDOM (written in jsx) of the result we want.

  // this makes a state, a state is something that can change and changes will affect the site.
  // each calls for setCount(x) will rerender this function, with the changed count variable, and it will do the rerendering i said earlier, react will change the value of 'count' and also detect what's changed, and it'll patch
  // yes states can almost do anything because react only cares to what's changed in the return value of this function, we can change class names, html tags, attributes, whatever that can change.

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

interface CounterButtonProps {
  label: string;
  onClick: () => void;
}

const CounterButton: React.FC<CounterButtonProps> = ({ label, onClick }) => {
  // this is a component, to make it easier to understand just think that the return value of this component will be used or replaced to where this component is used.
  // also this can also use hooks like useState.
  // <CounterButton label="UwU" />

  // and yes, the attributes? they're just parameters when destructuring the first param.

  // also inline styles here are damn better because look, we can write it as css object.
  // also yeah like i said states can affect anything so style stuff can also be state based if you want.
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


// final tl;dr

// in react, we just tell react what should change by building the ui again using jsx elements, and react's job is to apply these updates to the real document.
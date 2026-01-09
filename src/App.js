import React, { useState } from "react";
import BuggyDasherApp from "./components/BuggyDasherApp";
import FixedDasherApp from "./components/FixedDasherApp";
import "./App.css";

function App() {
  const [version, setVersion] = useState("before");

  return (
    <div className="App">
      <nav className="app-navbar">
        <h1>DoorDash Dasher App Demo</h1>
      </nav>

      <div className="toggle-card">
        <p>Full-Screen Map with Live Navigation</p>
        <div className="toggle-buttons">
          <button
            onClick={() => setVersion("before")}
            className={version === "before" ? "active" : ""}
          >
            Before Fix (Buggy 🐛)
          </button>
          <button
            onClick={() => setVersion("after")}
            className={version === "after" ? "active" : ""}
          >
            After Fix (Working ✅)
          </button>
        </div>
      </div>

      <main className="app-main">
        {version === "before" ? <BuggyDasherApp /> : <FixedDasherApp />}
      </main>
    </div>
  );
}

export default App;

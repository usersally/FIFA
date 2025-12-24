import React from "react";
import players from "./components/players";
import List from "./components/list";
import "./index.css";

export default function App() {
  return (
    <div className="container">
      {players.map((player) => (
        <List key={player.id} {...player} />
      ))}
    </div>
  );
}




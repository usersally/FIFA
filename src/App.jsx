import React from "react";
import PlayersList from "./components/PlayersList";

function App() {
  const appStyle = {
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f5f5f5",
    minHeight: "100vh",
    padding: "20px",
  };

  const titleStyle = {
    marginBottom: "30px",
    fontSize: "2.5rem",
    color: "#333",
  };

  return (
    <div style={appStyle}>
      <h1 style={titleStyle}>Dalton Brothers</h1>
      <PlayersList />
    </div>
  );
}

export default App;

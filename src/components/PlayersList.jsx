import React from "react";
import Player from "./Player";
import players from "../players";

const PlayersList = () => {
  const containerStyle = {
    display: "flex",
    flexDirection: "row",
    gap: "30px",
    padding: "20px",
    overflowX: "auto",
    backgroundColor: "#fff",
    borderRadius: "10px",
  };

  return (
    <div style={containerStyle}>
      {players.map((player, index) => (
        <Player key={index} {...player} />
      ))}
    </div>
  );
};

export default PlayersList;

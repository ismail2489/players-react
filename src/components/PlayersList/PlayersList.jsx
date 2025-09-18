
import React from "react";
import players from '../players.jsx';
import Player from "../player/Player.jsx";
import "./PlayersList.css";

const PlayersList = () => {
  return (
    <div className="players-container">
      {players.map((player, index) => (
        <Player key={index} {...player} />
      ))}


      <players />
      <Player />
    </div>
  );
};

export default PlayersList;

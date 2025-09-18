
import React from "react";
import "./Player.css";

const Player = ({ name, team, nationality, jerseyNumber, age, image }) => {
  return (
    <div className="card">
      <img src={image} alt={name} className="card-img" />
      <div className="card-body">
        <h2 className="card-title">{name}</h2>
        <p><strong>Team:</strong> {team}</p>
        <p><strong>Nationality:</strong> {nationality}</p>
        <p><strong>Jersey Number:</strong> {jerseyNumber}</p>
        <p><strong>Age:</strong> {age}</p>
      </div>
    </div>
  );
};



export default Player;

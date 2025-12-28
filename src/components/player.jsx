import React from "react";

const Player = ({ name, role, nationality, jerseyNumber, age, image }) => {
  const cardStyle = {
    width: "350px",
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
    overflow: "hidden",
    transition: "transform 0.3s, box-shadow 0.3s",
    cursor: "pointer",
  };

  const imageStyle = {
    width: "100%",
    height: "400px",
    objectFit: "cover",
    display: "block",
  };

  const bodyStyle = {
    padding: "20px",
  };

  const titleStyle = {
    margin: "0 0 15px 0",
    fontSize: "1.5rem",
    color: "#333",
  };

  const listStyle = {
    listStyle: "none",
    padding: 0,
    margin: 0,
  };

  const itemStyle = {
    padding: "8px 0",
    borderBottom: "1px solid #eee",
    fontSize: "0.95rem",
    color: "#666",
  };

  const labelStyle = {
    color: "#333",
    marginRight: "8px",
    fontWeight: "bold",
  };

  return (
    <div
      style={cardStyle}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-5px)";
        e.currentTarget.style.boxShadow =
          "0 0 8px #00aeffff, 0 0 16px #00aeffff, 0 0 32px rgba(103, 180, 235, 0.8)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 4px 12px rgba(80, 107, 174, 0.1)";
      }}
    >
      <img src={image} alt={name} style={imageStyle} />
      <div style={bodyStyle}>
        <h2 style={titleStyle}>{name}</h2>
        <ul style={listStyle}>
          <li style={itemStyle}>
            <span style={labelStyle}>Role:</span>
            {role}
          </li>
          <li style={itemStyle}>
            <span style={labelStyle}>Nationality:</span>
            {nationality}
          </li>
          <li style={itemStyle}>
            <span style={labelStyle}>Jersey Number:</span>
            {jerseyNumber}
          </li>
          <li style={{ ...itemStyle, borderBottom: "none" }}>
            <span style={labelStyle}>Age:</span>
            {age}
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Player;

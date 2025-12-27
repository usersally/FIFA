import React from "react";

const Player = ({ name, role, nationality, jerseyNumber, age, imageUrl }) => {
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
        e.currentTarget.style.boxShadow = "0 6px 20px rgba(0, 0, 0, 0.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.1)";
      }}
    >
      <img src={imageUrl} alt={name} style={imageStyle} />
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

// Default props
Player.defaultProps = {
  name: "Unknown Player",
  role: "No Team",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: 0,
  imageUrl: "https://via.placeholder.com/350x400/CCCCCC/ffffff?text=No+Image",
};

export default Player;

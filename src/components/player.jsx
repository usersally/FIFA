export default function Player({ id, name, role, personality, image }) {
  return (
    <div className="container">
      <img
        src={image}
        alt={name}
        className="card-image"
        style={{
          height: "auto",
          borderRadius: "15px",
          margin: "auto",
          boxShadow: "-moz-initial",
        }}
      />

      <div className="card-body">
        <h2>{name}</h2>
        <ul>
          <li>
            <strong>{id}</strong>
          </li>
          <li>
            <strong>{role}</strong>
          </li>
          <li>
            <strong>{personality}</strong>
          </li>
        </ul>
      </div>
    </div>
  );
}

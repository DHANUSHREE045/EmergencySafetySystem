import "./SafePointCard.css";

function SafePointCard({ point }) {
  return (
    <div className="safe-card">
      <h2 className="safe-title">{point.name}</h2>

      <div className="type">
        {point.type}
      </div>

      <p>
        <strong>Latitude:</strong> {point.latitude}
      </p>

      <p>
        <strong>Longitude:</strong> {point.longitude}
      </p>

      <button
  className="navigate-btn"
  onClick={() =>
    window.open(
      `https://www.google.com/maps?q=${point.latitude},${point.longitude}`,
      "_blank"
    )
  }
>
   Navigate
</button>
    </div>
  );
}

export default SafePointCard;
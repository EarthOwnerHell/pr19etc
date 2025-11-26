import "./TechnologyCard.css";

function TechnologyCard({ title, description, status }) {
  const checkStatus = {
    "not-started": "💤",
    completed: "✅",
    "in-progress": "⌛",
  };

  const checkStatusForClass = {
    "not-started": "card-not-started",
    completed: "card-completed",
    "in-progress": "card-in-progress",
  };
  return (
    <div className={checkStatusForClass[status]}>
      <div className="card__content">
        <header className="card__header">{title}</header>
        <span className="card__span">{description}</span>
        <span className="card__sticker">{checkStatus[status]}</span>
      </div>
    </div>
  );
}

export default TechnologyCard;

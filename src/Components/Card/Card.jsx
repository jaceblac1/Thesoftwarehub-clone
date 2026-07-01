import './Card.css';

function Card({icon: Icon, title, description}) {
  return (
    <div className="card">
      <div className="card-icon">
        <Icon size={32} />
      </div>

      <div className='card-content'>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default Card;
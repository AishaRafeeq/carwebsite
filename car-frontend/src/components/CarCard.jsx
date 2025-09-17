import { Link } from 'react-router-dom';

export default function CarCard({ car }) {
  return (
    <div className="card h-100 shadow-sm">
      {car.image && (
        <img src={car.image} className="card-img-top" alt={`${car.make} ${car.model}`} />
      )}
      <div className="card-body">
        <h5 className="card-title">{car.make} {car.model} ({car.year})</h5>
        <p className="card-text"><strong>Price:</strong> {new Intl.NumberFormat('en-QA', { style: 'currency', currency: 'QAR' }).format(car.price)}
</p>
        <Link to={`/cars/${car.id}`} className="btn btn-primary w-100">View Details</Link>
      </div>
    </div>
  );
}

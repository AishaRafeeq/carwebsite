import { useState } from 'react';

export default function FilterBar({ onSearch }) {
  const [query, setQuery] = useState('');
  const [minPrice, setMin] = useState('');
  const [maxPrice, setMax] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ query, minPrice, maxPrice });
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4 row g-2">
      <div className="col-md-4">
        <input
          type="text"
          placeholder="Search make/model..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="form-control"
        />
      </div>
      <div className="col-md-2">
        <input
          type="number"
          placeholder="Min Price"
          value={minPrice}
          onChange={(e) => setMin(e.target.value)}
          className="form-control"
        />
      </div>
      <div className="col-md-2">
        <input
          type="number"
          placeholder="Max Price"
          value={maxPrice}
          onChange={(e) => setMax(e.target.value)}
          className="form-control"
        />
      </div>
      <div className="col-md-2">
        <button className="btn btn-success w-100">Apply</button>
      </div>
    </form>
  );
}

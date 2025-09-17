import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CarList() {
  const [cars, setCars] = useState([]);
  const [filteredCars, setFilteredCars] = useState([]);
  const [selectedMake, setSelectedMake] = useState("All");
  const [selectedPrice, setSelectedPrice] = useState("All");
  const [selectedModel, setSelectedModel] = useState("All");
  const [selectedYear, setSelectedYear] = useState("All");
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchCars() {
      try {
        const response = await fetch("http://127.0.0.1:8000/api/cars/");
        if (!response.ok) throw new Error("HTTP error " + response.status);
        const data = await response.json();
        setCars(data);
        setFilteredCars(data);
      } catch (error) {
        console.error("Fetch error:", error);
      }
    }
    fetchCars();
  }, []);

  useEffect(() => {
    let filtered = cars;
    if (selectedMake !== "All") filtered = filtered.filter(c => c.make === selectedMake);
    if (selectedPrice !== "All") filtered = filtered.filter(c => parseFloat(c.price) <= parseFloat(selectedPrice));
    if (selectedModel !== "All") filtered = filtered.filter(c => c.model === selectedModel);
    if (selectedYear !== "All") filtered = filtered.filter(c => c.year === parseInt(selectedYear));
    setFilteredCars(filtered);
  }, [selectedMake, selectedPrice, selectedModel, selectedYear, cars]);

  function handleCardClick(car) {
    navigate(`/cars/${car.id}`);
  }

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }
        body {
          margin: 0;
          font-family: 'Poppins', sans-serif;
          background-color: #121820;
          color: #e6e6e6;
        }
        .logo {
          position: fixed;
          top: 20px;
          left: 20px;
          font-size: 28px;
          font-weight: 700;
          color: #dba934;
          cursor: pointer;
          text-transform: uppercase;
          letter-spacing: 3px;
          user-select: none;
          z-index: 1100;
        }
        .container {
          max-width: 1200px;
          margin: 80px auto 40px auto;
          padding: 0 20px;
        }
        .filter-container {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          margin-bottom: 30px;
          justify-content: center;
        }
        .filter-container select {
          background: #1e2733;
          color: #e6e6e6;
          padding: 12px 18px;
          font-size: 1rem;
          font-weight: 600;
          border: 1.5px solid transparent;
          border-radius: 10px;
          width: 180px;
          transition: border-color 0.3s ease, background-color 0.3s ease;
          appearance: none;
          cursor: pointer;
        }
        .filter-container select:hover,
        .filter-container select:focus {
          border-color: #dba934;
          background-color: #283240;
          outline: none;
        }
        .main-content h2 {
          font-family: 'Oswald', sans-serif;
          font-size: 2.6rem;
          font-weight: 900;
          color: #dba934;
          margin-bottom: 20px;
          border-left: 6px solid #f97316;
          padding-left: 14px;
          user-select: none;
        }
        .car-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 24px;
        }
        .car-card {
          background: #1e2733;
          border-radius: 16px;
          box-shadow: 0 4px 16px rgba(219, 169, 52, 0.3);
          cursor: pointer;
          overflow: hidden;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
          border: 1.5px solid transparent;
          display: flex;
          flex-direction: column;
        }
        .car-card:hover,
        .car-card:focus-visible {
          transform: translateY(-6px);
          box-shadow: 0 10px 28px rgba(219, 169, 52, 0.6);
          border-color: #dba934;
          outline: none;
        }
        .car-card img {
          width: 100%;
          height: 180px;
          object-fit: cover;
          flex-shrink: 0;
        }
        .car-info {
          padding: 16px 20px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          flex-grow: 1;
        }
        .car-info h3 {
          font-family: 'Oswald', sans-serif;
          font-size: 1.4rem;
          font-weight: 800;
          color: #e6e6e6;
          margin: 0;
          user-select: none;
        }
        .car-info p {
          font-size: 1.1rem;
          font-weight: 700;
          color: #dba934;
          margin: 0;
          user-select: none;
        }
      `}</style>

      <div className="logo" onClick={() => navigate('/')}>CarBuy</div>

      <div className="container">
        <div className="filter-container">
          <select onChange={e => setSelectedMake(e.target.value)} value={selectedMake}>
            <option value="All">Make</option>
            {["Toyota", "BMW", "Ford", "Audi"].map((make, i) => (
              <option key={i} value={make}>{make}</option>
            ))}
          </select>

          <select onChange={e => setSelectedPrice(e.target.value)} value={selectedPrice}>
            <option value="All">Price</option>
            <option value="50000">Under QAR 50,000</option>
            <option value="100000">Under QAR 100,000</option>
            <option value="200000">Under QAR 200,000</option>
          </select>

          <select onChange={e => setSelectedModel(e.target.value)} value={selectedModel}>
            <option value="All">Model</option>
            {[...new Set(cars.map(car => car.model))].sort().map((model, i) => (
              <option key={i} value={model}>{model}</option>
            ))}
          </select>

          <select onChange={e => setSelectedYear(e.target.value)} value={selectedYear}>
            <option value="All">Year</option>
            {[...new Set(cars.map(car => car.year))].sort((a,b) => b - a).map((year, i) => (
              <option key={i} value={year}>{year}</option>
            ))}
          </select>
        </div>

        <main className="main-content" aria-label="Available cars">
          <h2>Your Next Ride Awaits</h2>

          <div className="car-grid">
            {filteredCars.map(car => (
              <div
                key={car.id}
                className="car-card"
                onClick={() => handleCardClick(car)}
                tabIndex={0}
                role="button"
                aria-label={`View details of ${car.make} ${car.model}`}
                onKeyDown={(e) => { if (e.key === 'Enter') handleCardClick(car); }}
              >
                <img src={car.image} alt={`${car.make} ${car.model}`} />
                <div className="car-info">
                  <h3>{car.make} {car.model}</h3>
                  <p>{new Intl.NumberFormat('en-QA', { style: 'currency', currency: 'QAR' }).format(car.price)}</p>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </>
  );
}

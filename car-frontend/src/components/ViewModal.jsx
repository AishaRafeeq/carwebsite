import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchCars } from "../api/carAPI"; // ✅ Import your API service

export default function CarList() {
  const [cars, setCars] = useState([]);
  const [filteredCars, setFilteredCars] = useState([]);
  const [selectedMake, setSelectedMake] = useState("All");
  const [selectedPrice, setSelectedPrice] = useState("All");
  const [selectedModel, setSelectedModel] = useState("All");
  const [selectedYear, setSelectedYear] = useState("All");
  const [loading, setLoading] = useState(true); // ✅ Loading state
  const [error, setError] = useState(null); // ✅ Error state
  const navigate = useNavigate();

  useEffect(() => {
    async function loadCars() {
      try {
        setLoading(true);
        const { data } = await fetchCars(); // ✅ Use service
        setCars(data);
        setFilteredCars(data);
      } catch (err) {
        console.error("Fetch error:", err);
        setError("Failed to load cars. Please try again later.");
      } finally {
        setLoading(false);
      }
    }
    loadCars();
  }, []);

  // Filter cars
  useEffect(() => {
    let filtered = cars;

    if (selectedMake !== "All") {
      filtered = filtered.filter((car) => car.make === selectedMake);
    }
    if (selectedPrice !== "All") {
      filtered = filtered.filter(
        (car) => parseFloat(car.price) <= parseFloat(selectedPrice)
      );
    }
    if (selectedModel !== "All") {
      filtered = filtered.filter((car) => car.model === selectedModel);
    }
    if (selectedYear !== "All") {
      filtered = filtered.filter((car) => car.year === parseInt(selectedYear));
    }

    setFilteredCars(filtered);
  }, [selectedMake, selectedPrice, selectedModel, selectedYear, cars]);

  // Navigate to details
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
          background-color: #0f172a;
          color: #f1f5f9;
        }
        .container {
          max-width: 1200px;
          margin: 40px auto;
          display: flex;
          gap: 40px;
          flex-wrap: wrap;
          padding: 20px;
        }
        .logo {
          position: absolute;
          top: 20px;
          left: 20px;
          font-size: 24px;
          font-weight: 700;
          color: #f97316;
          cursor: pointer;
        }
        .filter-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 30px;
          flex-wrap: wrap;
        }
        .filter-container select {
          background: rgba(255, 255, 255, 0.2);
          color: #f1f5f9;
          padding: 12px 18px;
          font-size: 1rem;
          font-weight: 600;
          border: 2px solid #374151;
          border-radius: 8px;
          width: 200px;
          transition: background-color 0.3s, border-color 0.3s;
        }
        .filter-container select:hover {
          background: rgba(255, 255, 255, 0.3);
          border-color: #f97316;
        }
        .main-content {
          flex: 1;
          display: flex;
          flex-direction: column;
        }
        .main-content h2 {
          font-size: 2rem;
          font-weight: 700;
          color: #f1f5f9;
          margin-bottom: 30px;
          border-left: 4px solid #f97316;
          padding-left: 12px;
        }
        .car-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 20px;
        }
        .car-card {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 16px;
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.1);
          cursor: pointer;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          backdrop-filter: blur(8px);
        }
        .car-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
        }
        .car-card img {
          width: 100%;
          height: 180px;
          object-fit: cover;
          border-radius: 16px 16px 0 0;
        }
        .car-info {
          padding: 16px;
        }
        .car-info h3 {
          font-size: 1.2rem;
          font-weight: 600;
          color: #f1f5f9;
        }
        .car-info p {
          font-size: 1rem;
          font-weight: 600;
          color: #f97316;
        }
        .message {
          text-align: center;
          font-size: 1.3rem;
          font-weight: 600;
          margin-top: 40px;
          color: #f97316;
        }
      `}</style>

      <div className="logo">CarBuy</div>

      <div className="container">
        <div className="filter-container">
          <select onChange={(e) => setSelectedMake(e.target.value)} value={selectedMake}>
            <option value="All">Make</option>
            {["Toyota", "BMW", "Ford", "Audi"].map((make, index) => (
              <option key={index} value={make}>{make}</option>
            ))}
          </select>

          <select onChange={(e) => setSelectedPrice(e.target.value)} value={selectedPrice}>
            <option value="All">Price</option>
            <option value="50000">Under $50,000</option>
            <option value="100000">Under $100,000</option>
            <option value="200000">Under $200,000</option>
          </select>

          <select onChange={(e) => setSelectedModel(e.target.value)} value={selectedModel}>
            <option value="All">Model</option>
            {["Sedan", "SUV", "Coupe", "Convertible"].map((model, index) => (
              <option key={index} value={model}>{model}</option>
            ))}
          </select>

          <select onChange={(e) => setSelectedYear(e.target.value)} value={selectedYear}>
            <option value="All">Year</option>
            {["2021", "2020", "2019", "2018"].map((year, index) => (
              <option key={index} value={year}>{year}</option>
            ))}
          </select>
        </div>

        <main className="main-content">
          <h2>Your next ride awaits</h2>

          {loading && <p className="message">Loading cars...</p>}
          {error && <p className="message">{error}</p>}
          {!loading && !error && filteredCars.length === 0 && (
            <p className="message">🚗 Nothing found matching your filters.</p>
          )}

          <div className="car-grid">
            {filteredCars.map((car) => (
              <div
                key={car.id}
                className="car-card"
                onClick={() => handleCardClick(car)}
                tabIndex={0}
                aria-label={`View details of ${car.make} ${car.model}`}
              >
                <img src={car.image} alt={`${car.make} ${car.model}`} />
                <div className="car-info">
                  <h3>{car.make} {car.model}</h3>
                  <p>Price: ${car.price}</p>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </>
  );
}

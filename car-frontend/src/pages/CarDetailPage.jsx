import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const CarDetailPage = () => {
  const { id } = useParams(); // get car ID from URL
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formVisible, setFormVisible] = useState(false);
  const [formData, setFormData] = useState({
    client_name: '',
    client_email: '',
    client_phone: '',
    preferred_datetime: '',
    message: '',
  });
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formError, setFormError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  useEffect(() => {
    console.log(`Fetching car details for ID: ${id}`);
    // Fetch car details from API
    fetch(`/api/cars/${id}/`)  // adjust API path if needed
      .then(res => {
        if (!res.ok) throw new Error('Car not found');
        return res.json();
      })
      .then(data => {
        console.log('Car data fetched:', data);
        setCar(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching car data:', err);
        setCar(null);
        setLoading(false);
      });
  }, [id]);

  const handleInputChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitting(true);
    setFormError(null);
    setSuccessMessage(null);

    const payload = {
      ...formData,
      car: id,
      status: 'pending',
    };

    console.log('Submitting form with data:', payload);

    fetch('/api/clientrequests/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
      .then(async (res) => {
        setFormSubmitting(false);
        if (!res.ok) {
          const errorData = await res.json();
          console.error('Form submission error:', errorData);
          throw new Error(JSON.stringify(errorData));
        }
        setSuccessMessage('Viewing request submitted successfully!');
        setFormData({
          client_name: '',
          client_email: '',
          client_phone: '',
          preferred_datetime: '',
          message: '',
        });
        setFormVisible(false);
      })
      .catch(err => {
        console.error('Form submission failed:', err);
        setFormError('Failed to submit. Please check your inputs.');
        setFormSubmitting(false);
      });
  };

  console.log('Render - formVisible:', formVisible);

  if (loading) return <div>Loading car details...</div>;
  if (!car) return <div>Car not found.</div>;

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto' }}>
      <h2>{car.make} {car.model} ({car.year})</h2>
      <img
        src={car.image_url || 'https://via.placeholder.com/600x400'}
        alt={`${car.make} ${car.model}`}
        style={{ maxWidth: '100%' }}
      />
      <p><strong>Price:</strong> ${car.price.toLocaleString()}</p>
      <p><strong>Description:</strong> {car.description || 'No description available.'}</p>

      <button
        onClick={() => {
          console.log('Schedule a View button clicked');
          setFormVisible(true);
        }}
        style={{ padding: '10px 20px', margin: '20px 0' }}
      >
        Schedule a View
      </button>

      {formVisible && (
        <div
          style={{
            border: '1px solid #ccc',
            padding: '20px',
            borderRadius: '5px',
            backgroundColor: '#f9f9f9',
            marginTop: '20px',
            display: 'block', // ensure visibility
            zIndex: 1000,
            position: 'relative',
          }}
        >
          <h3>Schedule a Viewing</h3>
          {formError && <p style={{ color: 'red' }}>{formError}</p>}
          {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '10px' }}>
              <label>Your Name:<br />
                <input
                  type="text"
                  name="client_name"
                  value={formData.client_name}
                  onChange={handleInputChange}
                  required
                  disabled={formSubmitting}
                />
              </label>
            </div>
            <div style={{ marginBottom: '10px' }}>
              <label>Your Email:<br />
                <input
                  type="email"
                  name="client_email"
                  value={formData.client_email}
                  onChange={handleInputChange}
                  required
                  disabled={formSubmitting}
                />
              </label>
            </div>
            <div style={{ marginBottom: '10px' }}>
              <label>Your Phone:<br />
                <input
                  type="tel"
                  name="client_phone"
                  value={formData.client_phone}
                  onChange={handleInputChange}
                  required
                  disabled={formSubmitting}
                />
              </label>
            </div>
            <div style={{ marginBottom: '10px' }}>
              <label>Preferred Date & Time:<br />
                <input
                  type="datetime-local"
                  name="preferred_datetime"
                  value={formData.preferred_datetime}
                  onChange={handleInputChange}
                  required
                  disabled={formSubmitting}
                />
              </label>
            </div>
            <div style={{ marginBottom: '10px' }}>
              <label>Additional Message:<br />
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  disabled={formSubmitting}
                />
              </label>
            </div>
            <button type="submit" disabled={formSubmitting}>
              {formSubmitting ? 'Submitting...' : 'Submit'}
            </button>{' '}
            <button type="button" onClick={() => setFormVisible(false)} disabled={formSubmitting}>
              Cancel
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default CarDetailPage;

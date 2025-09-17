import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchCarDetail, createClientRequest } from '../api/carAPI';
import toast, { Toaster } from 'react-hot-toast';

export default function CarDetailPage() {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    client_name: '',
    client_email: '',
    client_phone: '',
    preferred_datetime: '',
    message: '',
  });
  const [formSubmitting, setFormSubmitting] = useState(false);

  useEffect(() => {
    fetchCarDetail(id)
      .then((res) => setCar(res.data))
      .catch((err) => console.error('Error fetching car:', err));
  }, [id]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitting(true);

    const payload = { ...formData, car: id, status: 'pending' };

    createClientRequest(payload)
      .then(() => {
        toast.success('Viewing request submitted!');
        setFormData({
          client_name: '',
          client_email: '',
          client_phone: '',
          preferred_datetime: '',
          message: '',
        });
        setTimeout(() => setShowModal(false), 2000);
      })
      .catch((err) => {
        console.error(err);
        toast.error('Submission failed. Please try again.');
      })
      .finally(() => {
        setFormSubmitting(false);
      });
  };

  const formatDate = (iso) =>
    new Date(iso).toLocaleString('en-GB', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

  if (!car) return <p>Loading...</p>;

  return (
    <>
      <Toaster position="top-right" />
      <style>{`
        body {
          margin: 0;
          font-family: 'Poppins', sans-serif;
          background-color: #121820;
          color: #e6e6e6;
        }
        .container {
          max-width: 920px;
          margin: 40px auto;
          padding: 0 20px;
        }
        .title {
          text-align: center;
          margin-bottom: 30px;
        }
        .title h2 {
          color: #dba934;
          font-size: 2.8rem;
          font-weight: 700;
          margin: 0;
        }
        .sold-badge {
          background-color: #b84141;
          color: white;
          padding: 4px 10px;
          border-radius: 6px;
          font-size: 0.9rem;
          margin-left: 8px;
          font-weight: 600;
        }
        .car-image {
          width: 100%;
          height: 480px;
          object-fit: cover;
          border-radius: 12px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.5);
          margin-bottom: 30px;
          border: 1.5px solid #2e3440;
        }
        .specs {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 24px;
          justify-content: center;
        }
        .spec-tag {
          background-color: #1e2733;
          color: #e6e6e6;
          padding: 10px 16px;
          border-radius: 8px;
          font-size: 0.95rem;
          font-weight: 600;
          border: 1px solid #2e3440;
        }
        .spec-tag strong { color: #dba934; }
        .price-box {
          background-color: #dba934;
          color: #121820;
          padding: 14px 22px;
          border-radius: 10px;
          font-size: 1.8rem;
          font-weight: 700;
          text-align: center;
          margin: 0 auto 30px;
          box-shadow: none;
          border: 1.5px solid #a37f21;
        }
        .info-box {
          background-color: #1e2733;
          padding: 26px;
          border-radius: 12px;
          margin-bottom: 30px;
          line-height: 1.6;
          border: 1px solid #2e3440;
        }
        .info-box p {
          margin: 14px 0;
          font-size: 1rem;
        }
        .info-box strong {
          color: #dba934;
        }
        .btn-view {
          background-color: #dba934;
          color: #121820;
          padding: 14px 32px;
          font-size: 1.1rem;
          font-weight: 700;
          border: none;
          border-radius: 14px;
          cursor: pointer;
          box-shadow: none;
          transition: background 0.3s ease;
          display: block;
          margin: 0 auto 40px;
          border: 1.5px solid #a37f21;
        }
        .btn-view:hover {
          background-color: #b28b2d;
          border-color: #927522;
        }

        .modal-backdrop {
          position: fixed; inset: 0;
          background: rgba(0,0,0,0.75);
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        .modal-content {
          background: #1e2733;
          padding: 24px;
          border-radius: 12px;
          max-width: 400px;
          width: 100%;
          color: #e6e6e6;
          position: relative;
          border: 1px solid #2e3440;
        }
        .modal-close {
          position: absolute;
          top: 12px; right: 14px;
          background: none;
          border: none;
          color: #e6e6e6;
          font-size: 1.4rem;
          cursor: pointer;
        }
        form {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        input, textarea {
          padding: 10px;
          border-radius: 8px;
          border: 1px solid #2e3440;
          background: #121820;
          color: #e6e6e6;
          font-size: 0.95rem;
          transition: border-color 0.2s ease;
        }
        input:focus, textarea:focus {
          border-color: #dba934;
          outline: none;
        }
        label {
          font-size: 0.95rem;
          font-weight: 500;
        }
        textarea {
          min-height: 60px;
        }
        .buttons {
          display: flex;
          gap: 12px;
        }
        .btn-submit {
          background-color: #dba934;
          color: #121820;
          flex: 1;
          padding: 12px;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.3s ease;
          border: 1.5px solid #a37f21;
        }
        .btn-submit:hover {
          background-color: #b28b2d;
          border-color: #927522;
        }
        .btn-cancel {
          background-color: #475569;
          color: #e6e6e6;
          flex: 1;
          padding: 12px;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.3s ease;
          border: 1.5px solid #576880;
        }
        .btn-cancel:hover {
          background-color: #64748b;
          border-color: #738a9e;
        }
      `}</style>

      <div className="container">
        <div className="title">
          <h2>
            {car.make} {car.model} ({car.year})
            {car.is_sold && <span className="sold-badge">SOLD</span>}
          </h2>
        </div>

        {car.image && (
          <img
            className="car-image"
            src={car.image}
            alt={`${car.make} ${car.model}`}
          />
        )}

        <div className="specs">
          <div className="spec-tag"><strong>Make:</strong> {car.make}</div>
          <div className="spec-tag"><strong>Model:</strong> {car.model}</div>
          <div className="spec-tag"><strong>Year:</strong> {car.year}</div>
          <div className="spec-tag"><strong>Ref#:</strong> {car.reference_number}</div>
        </div>

        <div className="price-box">
          {new Intl.NumberFormat('en-QA', {
            style: 'currency',
            currency: 'QAR',
            minimumFractionDigits: 0
          }).format(car.price)}
        </div>

        <div className="info-box">
          <p><strong>Description:</strong> {car.description || 'No description.'}</p>
          <p><strong>Created At:</strong> {formatDate(car.created_at)}</p>
          <p><strong>Last Updated:</strong> {formatDate(car.updated_at)}</p>
        </div>

        <button className="btn-view" onClick={() => setShowModal(true)}>
          Schedule Viewing
        </button>
      </div>

      {showModal && (
        <div className="modal-backdrop" onClick={() => !formSubmitting && setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            <button className="modal-close" onClick={() => !formSubmitting && setShowModal(false)}>
              &times;
            </button>
            <h3 style={{ color: '#dba934', marginBottom: '16px', fontWeight: 700, fontSize: '1.2rem' }}>
              Request a Viewing
            </h3>

            <form onSubmit={handleSubmit}>
              <label>Your Name:
                <input type="text" name="client_name" value={formData.client_name} onChange={handleInputChange} required disabled={formSubmitting} />
              </label>
              <label>Your Email:
                <input type="email" name="client_email" value={formData.client_email} onChange={handleInputChange} required disabled={formSubmitting} />
              </label>
              <label>Your Phone:
                <input type="tel" name="client_phone" value={formData.client_phone} onChange={handleInputChange} required disabled={formSubmitting} />
              </label>
              <label>Preferred Date & Time:
                <input type="datetime-local" name="preferred_datetime" value={formData.preferred_datetime} onChange={handleInputChange} required disabled={formSubmitting} />
              </label>
              
              <div className="buttons">
                <button type="submit" className="btn-submit" disabled={formSubmitting}>
                  {formSubmitting ? 'Submitting...' : 'Submit'}
                </button>
                <button type="button" className="btn-cancel" onClick={() => !formSubmitting && setShowModal(false)} disabled={formSubmitting}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

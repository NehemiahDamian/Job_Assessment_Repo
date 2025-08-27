import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../ItemDetail.css'; 

function ItemDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [total, setTotal] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const numericId = parseInt(id, 10);

  useEffect(() => {
    setIsLoading(true);
    fetch(`http://localhost:4001/api/items/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Network error');
        return res.json();
      })
      .then(data => {
        setItem(data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error(err);
        navigate('/');
      });
  }, [id, navigate]);

  useEffect(() => {
    fetch(`http://localhost:4001/api/items?page=1&limit=1`)
      .then(res => res.json())
      .then(data => setTotal(data.total))
      .catch(err => console.error(err));
  }, []);

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading item details...</p>
      </div>
    );
  }

  return (
    <div className="item-detail-container">
      <div className="item-card">
        <div className="item-header">
          <h2 className="item-title">{item.name}</h2>
          <span className="item-category-badge">{item.category}</span>
        </div>
        
        <div className="item-content">
          <div className="item-info">
            <div className="info-row">
              <span className="info-label">Category:</span>
              <span className="info-value">{item.category}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Price:</span>
              <span className="info-price">${item.price}</span>
            </div>
          </div>
        </div>

        <div className="navigation-controls">
          <button
            className="nav-button prev-button"
            onClick={() => navigate(`/items/${numericId - 1}`)}
            disabled={numericId <= 1}
          >
            ← Previous
          </button>
          
          <span className="page-indicator">
            Item {numericId} of {total || '...'}
          </span>
          
          <button
            className="nav-button next-button"
            onClick={() => navigate(`/items/${numericId + 1}`)}
            disabled={total !== null && numericId >= total}
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}

export default ItemDetail;
import React from 'react';
import { useParams } from 'react-router-dom';

export default function ItemDetail() {
  const { category, id } = useParams();

  // In a real app we'd fetch the item by id. For demo, show placeholder content.
  const img = 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=60';

  return (
    <div className="card mb-3 shadow-sm">
      <div className="row g-0">
        <div className="col-md-4">
          <img src={img} className="img-fluid rounded-start" alt="item" />
        </div>
        <div className="col-md-8">
          <div className="card-body">
            <h4 className="card-title">{category} — Item {id}</h4>
            <p className="text-muted">A delightful item from our {category} menu. Crafted with care and premium ingredients.</p>
            <p><strong>Price:</strong> $3.50</p>
            <button className="btn btn-primary">Add to cart</button>
          </div>
        </div>
      </div>
    </div>
  );
}

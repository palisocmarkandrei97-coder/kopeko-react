import React from 'react';
import { useParams, Link } from 'react-router-dom';

const sample = {
  coffee: [ { id: '1', name: 'Americano', img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=60' }, { id: '2', name: 'Latte', img: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=600&q=60' } ],
  tea: [ { id: '3', name: 'Green Tea', img: 'https://images.unsplash.com/photo-1505250469679-203ad9ced0cb?auto=format&fit=crop&w=600&q=60' } ],
  pastries: [ { id: '4', name: 'Croissant', img: 'https://images.unsplash.com/photo-1558021212-51b6bba3908d?auto=format&fit=crop&w=600&q=60' } ]
};

export default function MenuCategory() {
  const { category } = useParams();
  const items = sample[category] || [];

  return (
    <div>
      <h4 className="mb-3">{category?.charAt(0).toUpperCase() + category?.slice(1) || 'Category'}</h4>
      <div className="row">
        {items.map(i => (
          <div className="col-md-6" key={i.id}>
            <div className="card mb-3 shadow-sm">
              <div className="row g-0">
                <div className="col-4">
                  <img src={i.img} className="img-fluid rounded-start" alt={i.name} />
                </div>
                <div className="col-8">
                  <div className="card-body">
                    <h5 className="card-title">{i.name}</h5>
                    <p className="card-text text-muted">A delicious choice from our {category} selection.</p>
                    <Link to={`${i.id}`} className="btn btn-sm btn-primary">View details</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

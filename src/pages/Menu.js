import React, { useMemo, useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import './Menu.css';

const MENU_ITEMS = [
  { id: 1, category: 'coffee', name: 'Espresso', desc: 'Intense, concentrated shot', price: 2.5, img: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=60' },
  { id: 2, category: 'coffee', name: 'Americano', desc: 'Espresso with hot water', price: 3.0, img: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=800&q=60' },
  { id: 3, category: 'coffee', name: 'Cappuccino', desc: 'Espresso, steamed milk, foam', price: 3.5, img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=60' },
  { id: 4, category: 'coffee', name: 'Latte', desc: 'Smooth espresso with steamed milk', price: 3.8, img: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=800&q=60' },
  { id: 5, category: 'coffee', name: 'Flat White', desc: 'Velvety microfoam with ristretto shots', price: 3.9, img: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=60' },
  { id: 6, category: 'coffee', name: 'Mocha', desc: 'Chocolate, espresso and steamed milk', price: 4.1, img: 'https://images.immediate.co.uk/production/volatile/sites/30/2020/08/mocha-001-8301418.jpg?quality=90&resize=440,400' },
  { id: 7, category: 'coffee', name: 'Iced Coffee', desc: 'Chilled brewed coffee over ice', price: 3.2, img: 'https://frostingandfettuccine.com/wp-content/uploads/2022/12/Caramel-Iced-Coffee-6.jpg' },
  { id: 8, category: 'coffee', name: 'Cold Brew', desc: 'Slow-steeped cold brew, smooth and sweet', price: 4.0, img: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=800&q=60' },
  { id: 9, category: 'coffee', name: 'Nitro Cold Brew', desc: 'Nitrogen-infused cold brew, creamy and effervescent', price: 4.8, img: 'https://popmenucloud.com/cdn-cgi/image/width%3D1200%2Cheight%3D1200%2Cfit%3Dscale-down%2Cformat%3Dauto%2Cquality%3D60/qygwsptl/054a2236-0a4d-4df0-9836-de7fca8aad98.jpg' },
  { id: 10, category: 'tea', name: 'Matcha Latte', desc: 'Ceremonial matcha with steamed milk', price: 4.0, img: 'https://images.unsplash.com/photo-1510627498534-cf7e9002facc?auto=format&fit=crop&w=800&q=60' },
  { id: 11, category: 'tea', name: 'Chai Latte', desc: 'Spiced black tea with milk', price: 3.8, img: 'https://images.immediate.co.uk/production/volatile/sites/30/2020/08/chai-latte-4e5fe2f.jpg?quality=90&resize=440,400' },
  { id: 12, category: 'tea', name: 'Iced Matcha', desc: 'Cold matcha with milk and ice', price: 4.2, img: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=60' },
  { id: 13, category: 'tea', name: 'Herbal Tea', desc: 'Seasonal herbal infusion', price: 3.0, img: 'https://images.moneycontrol.com/static-mcnews/2024/10/20241007055910_4.jpg?impolicy=website&width=770&height=431' },
  { id: 15, category: 'pastries', name: 'Blueberry Muffin', desc: 'Soft muffin with juicy berries', price: 2.9, img: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=60' },
  { id: 16, category: 'pastries', name: 'Chocolate Cake Slice', desc: 'Rich chocolate layer cake', price: 4.5, img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=60' },
  { id: 17, category: 'pastries', name: 'Scone (Daily)', desc: 'Baked fresh daily — ask for today’s flavor', price: 2.6, img: 'https://images.unsplash.com/photo-1510627498534-cf7e9002facc?auto=format&fit=crop&w=800&q=60' },
  { id: 18, category: 'pastries', name: 'Bagel & Cream Cheese', desc: 'Toasted bagel with house cream cheese', price: 3.0, img: 'https://realfood.tesco.com/media/images/2726-Bagel-1-h-51d92834-3fd1-4c64-b6c2-8c00514d37d0-0-472x310.jpg' }
];

export default function Menu() {
  const [active, setActive] = useState('all');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState({});
  const [cartCount, setCartCount] = useState(0);

  const categories = useMemo(() => ['all', ...Array.from(new Set(MENU_ITEMS.map(i => i.category)))], []);

  const filtered = useMemo(() => {
    return MENU_ITEMS.filter(i => (active === 'all' || i.category === active) && (i.name.toLowerCase().includes(query.toLowerCase()) || i.desc.toLowerCase().includes(query.toLowerCase())));
  }, [active, query]);

  return (
    <div className="menu-page container">
      <div className="menu-grid">
        <aside className="menu-side" aria-label="Menu categories">
          <h3>Menu</h3>
          <div className="categories">
            {categories.map(cat => (
              <button key={cat} className={"cat-btn " + (cat === active ? 'active' : '')} onClick={() => setActive(cat)}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</button>
            ))}
          </div>

          <div className="side-note">
            <p className="muted">All prices in USD. Ask our barista for allergens.</p>
          </div>
        </aside>

        <main className="menu-main">
          <div className="menu-controls">
            <div className="search">
              <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search menu, e.g. latte" aria-label="Search menu" />
            </div>
            <div className="view-links">
              <Link to="/menu">Full menu</Link>
              <Link to="/menu/specials">Specials</Link>
            </div>
          </div>

          <div className="menu-header-controls" style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
            <div style={{fontSize:'0.95rem', color:'rgba(0,0,0,0.7)'}}>{filtered.length} items</div>
            <div style={{display:'flex',alignItems:'center',gap:8}}>
              <div className="cart-badge" aria-live="polite">Cart: {cartCount}</div>
            </div>
          </div>

          <div className="items-grid">
            {filtered.map(item => (
              <article key={item.id} className="menu-card">
                <div className="card-media"><img src={item.img} alt={item.name} /></div>
                <div className="card-body">
                  <div className="card-head">
                    <h4>{item.name}</h4>
                    <div className="price">${item.price.toFixed(2)}</div>
                  </div>
                  <p className="desc muted">{item.desc}</p>
                  {expanded[item.id] && (
                    <div className="extra-details" style={{marginTop:6, color:'#4a2f26'}}>
                      <div><strong>Category:</strong> {item.category}</div>
                      <div><strong>ID:</strong> {item.id}</div>
                    </div>
                  )}
                  <div className="card-actions">
                    <button
                      className="details-btn"
                      aria-expanded={!!expanded[item.id]}
                      aria-controls={`details-${item.id}`}
                      onClick={() => setExpanded(prev => ({...prev, [item.id]: !prev[item.id]}))}
                    >
                      {expanded[item.id] ? 'Hide' : 'Details'}
                    </button>
                    <button
                      className="add-btn"
                      aria-label={`Add ${item.name} to cart`}
                      onClick={() => setCartCount(c => c + 1)}
                    >
                      Add
                    </button>
                  </div>
                </div>
              </article>
            ))}

            {filtered.length === 0 && (
              <div className="empty">No items match your search. Try another keyword.</div>
            )}
          </div>

          <Outlet />
        </main>
      </div>
    </div>
  );
}

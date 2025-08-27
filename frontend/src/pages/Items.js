import React, { useEffect, useState } from 'react';
import { useData } from '../state/DataContext';
import { Link } from 'react-router-dom';
import { FixedSizeList as List } from 'react-window';
import '../items.css'

function Items() {
  const { items, fetchItems } = useData();
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState('');
  const [total, setTotal] = useState(0);
  const limit = 20;

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);

    fetchItems(controller.signal, { page, q: query, limit })
      .then(data => setTotal(data.total))
      .catch(err => {
        if (err.name !== 'AbortError') console.error(err);
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [fetchItems, page, query]);

  // Calculate total pages
  const totalPages = Math.ceil(total / limit);

  return (
    <div className="items-container">
      <div className="items-header">
        <h1 className="items-title">Products</h1>
        
        <div className="search-container">
          <div className="search-icon">🔍</div>
          <input
            type="text"
            className="search-input"
            placeholder="Search products..."
            value={query}
            onChange={e => {
              setQuery(e.target.value);
              setPage(1);
            }}
          />
        </div>
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading products...</p>
        </div>
      ) : items.length === 0 ? (
        <div className="no-items">
          <div className="no-items-icon">📦</div>
          <p>No products found{query && ` for "${query}"`}.</p>
        </div>
      ) : (
        <>
          <div className="items-list-container">
            <div className="list-header">
              <span>Product Name</span>
              <span>Category</span>
              <span>Price</span>
            </div>
            
            <List
              height={400}
              itemCount={items.length}
              itemSize={70}
              width="100%"
            >
              {({ index, style }) => {
                const item = items[index];
                return (
                  <div style={style}>
                    <div className="item-row">
                      <div className="item-name">
                        <Link 
                          to={`/items/${item.id}`} 
                          className="item-link"
                        >
                          {item.name}
                        </Link>
                      </div>
                      <div className="item-category">{item.category}</div>
                      <div className="item-price">${item.price}</div>
                    </div>
                  </div>
                );
              }}
            </List>
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button 
                className="page-button" 
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
              >
                Previous
              </button>
              
              <div className="page-info">
                Page {page} of {totalPages}
              </div>
              
              <button 
                className="page-button" 
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Items;
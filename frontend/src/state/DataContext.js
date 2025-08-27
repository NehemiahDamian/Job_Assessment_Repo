// state/DataContext.js
import React, { createContext, useCallback, useContext, useState } from 'react';

const DataContext = createContext();

export function DataProvider({ children }) {
  const [items, setItems] = useState([]);

  const fetchItems = useCallback(async (signal, { page = 1, q = '', limit = 20 } = {}) => {
    const res = await fetch(
      `http://localhost:4001/api/items?page=${page}&q=${encodeURIComponent(q)}&limit=${limit}`,
      { signal }
    );
    if (!res.ok) throw new Error('Failed to fetch items');
    const json = await res.json();
    setItems(json.items);
    return json; // return full response (items, total, page, limit)
  }, []);

  return (
    <DataContext.Provider value={{ items, fetchItems }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);

import React, { useState, useEffect } from 'react';
import axios from 'axios';

const FieldList = () => {
  const [fields, setFields] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchFields();
  }, [search]);

  const fetchFields = async () => {
    const res = await axios.get(`/api/fields?type=${search}`);
    setFields(res.data);
  };

  return (
    <div>
      <h2>Available Sports Fields</h2>
      <input type="text" placeholder="Search by type (e.g., futsal)" value={search} onChange={(e) => setSearch(e.target.value)} />
      <ul>
        {fields.map(field => (
          <li key={field.id}>
            <strong>{field.name}</strong> - Type: {field.type} - Price: ${field.price}/hour
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FieldList;
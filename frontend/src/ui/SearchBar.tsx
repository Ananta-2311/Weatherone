import React, { useState } from 'react';

export function SearchBar({ initial, onSubmit }: { initial?: string; onSubmit: (value: string) => void }) {
  const [value, setValue] = useState(initial ?? '');
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (value.trim()) onSubmit(value.trim());
      }}
      style={{ display: 'flex', gap: 8 }}
    >
      <input
        aria-label="City"
        placeholder="Search city..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        style={{ flex: 1, padding: 8 }}
      />
      <button type="submit">Search</button>
    </form>
  );
}


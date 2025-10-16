import React from 'react';

export function WeatherCard({ data, unit }: { data: any; unit: string }) {
  const temp = Math.round(data.main?.temp ?? 0);
  const feels = Math.round(data.main?.feels_like ?? 0);
  const desc = data.weather?.[0]?.description ?? '';
  const name = data.name ?? '';
  const icon = data.weather?.[0]?.icon;
  const iconUrl = icon ? `https://openweathermap.org/img/wn/${icon}@2x.png` : undefined;

  return (
    <div style={{ border: '1px solid #e5e7eb', borderRadius: 8, padding: 16, marginBottom: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {iconUrl && <img src={iconUrl} alt={desc} width={64} height={64} />}
        <div>
          <div style={{ fontSize: 20, fontWeight: 600 }}>{name}</div>
          <div style={{ color: '#374151', textTransform: 'capitalize' }}>{desc}</div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 24, marginTop: 12 }}>
        <div style={{ fontSize: 40, fontWeight: 700 }}>{temp}{unit}</div>
        <div style={{ color: '#6b7280' }}>Feels like {feels}{unit}</div>
      </div>
    </div>
  );
}


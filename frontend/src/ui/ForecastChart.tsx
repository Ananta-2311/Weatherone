import React, { useMemo } from 'react';

export function ForecastChart({ data, unit }: { data: any; unit: string }) {
  const points = useMemo(() => {
    const list: Array<{ t: string; y: number }> = (data?.list ?? []).slice(0, 16).map((d: any) => ({
      t: d.dt_txt,
      y: Math.round(d.main.temp)
    }));
    return list;
  }, [data]);

  if (!points.length) return null;

  return (
    <div style={{ border: '1px solid #e5e7eb', borderRadius: 8, padding: 16 }}>
      <div style={{ fontWeight: 600, marginBottom: 8 }}>Next hours</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 8 }}>
        {points.map((p, idx) => (
          <div key={idx} style={{ background: '#f9fafb', borderRadius: 6, padding: 8, textAlign: 'center' }}>
            <div style={{ fontSize: 12, color: '#6b7280' }}>{new Date(p.t).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
            <div style={{ fontSize: 18, fontWeight: 700 }}>{p.y}{unit}</div>
          </div>
        ))}
      </div>
    </div>
  );
}


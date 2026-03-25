import type { JSX } from "react";

export default function Cell_Renderer({ value }: { value: any }): JSX.Element {
  if (value === null || value === undefined) {
    return <span className="text-gray-500">—</span>;
  }

  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
    return <span>{String(value)}</span>;
  }

  if (Array.isArray(value)) {
    return (
      <div className="space-y-1">
        {value.map((item, idx) => (
          <div key={idx}>
            {Array.isArray(item) ? (
              <span>{item.join(' of ')}</span>
            ) : (
              <Cell_Renderer value={item} />
            )}
          </div>
        ))}
      </div>
    );
  }

  if (typeof value === 'object') {
    return (
      <div className="space-y-1">
        {Object.entries(value).map(([key, val]) => (
          <div key={key} className="text-sm">
            <span className="font-semibold">{key}:</span> <Cell_Renderer value={val} />
          </div>
        ))}
      </div>
    );
  }

  return <span>{String(value)}</span>;
}
import { useState } from "react";
import { properties, tenants, taka } from "../data";

export function Overview() {
  const rented = properties.filter((p) => p.status === "Rented");
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {[["Total properties", properties.length], ["Rented", rented.length], ["Vacant", properties.length - rented.length],
        ["Monthly rent", taka(rented.reduce((s, p) => s + p.rent, 0))]].map(([k, v]) => (
        <div key={k} className="card"><p className="text-stone-500">{k}</p><p className="text-3xl font-bold text-brand">{v}</p></div>
      ))}
    </div>
  );
}

export function Tenants() {
  return (
    <div className="card overflow-x-auto">
      <table className="w-full whitespace-nowrap text-left">
        <thead><tr><th className="p-2">Name</th><th className="p-2">Property</th><th className="p-2">Phone</th><th className="p-2">Rent</th></tr></thead>
        <tbody>{tenants.map((t) => <tr key={t.name} className="border-t border-stone-200"><td className="p-2">{t.name}</td><td className="p-2">{t.property}</td><td className="p-2">{t.phone}</td><td className="p-2">{taka(t.rent)}</td></tr>)}</tbody>
      </table>
    </div>
  );
}

export function Payments() {
  const [paid, setPaid] = useState([]);
  return (
    <div className="space-y-3">
      {tenants.map((t) => (
        <div key={t.name} className="card flex flex-wrap items-center justify-between gap-2">
          <span>{t.name}, {taka(t.rent)}</span>
          {paid.includes(t.name) ? <span className="font-semibold text-brand">Paid</span> : <button className="btn" onClick={() => setPaid([...paid, t.name])}>Mark as paid</button>}
        </div>
      ))}
    </div>
  );
}

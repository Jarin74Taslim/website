import { useState } from "react";
import PropertyCard from "../components/PropertyCard";
import { properties } from "../data";

function Listing() {
  const [q, setQ] = useState(""), [type, setType] = useState(""), [max, setMax] = useState("");
  const list = properties.filter((p) =>
    (p.title + p.area).toLowerCase().includes(q.toLowerCase()) && (!type || p.type === type) && (!max || p.rent <= Number(max)));
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <input aria-label="Search" placeholder="Search by name or area" value={q} onChange={(e) => setQ(e.target.value)} />
        <select aria-label="Type" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">All types</option>
          {["Flat", "Studio", "House", "Office"].map((t) => <option key={t}>{t}</option>)}
        </select>
        <input aria-label="Maximum rent" type="number" min="0" placeholder="Maximum rent" value={max} onChange={(e) => setMax(e.target.value)} />
      </div>
      {!list.length && <p>No property matches. Try removing a filter.</p>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{list.map((p) => <PropertyCard key={p.id} p={p} />)}</div>
    </div>
  );
}
export default Listing;

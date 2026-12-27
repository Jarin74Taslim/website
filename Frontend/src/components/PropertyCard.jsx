import { Link } from "react-router";
import { taka } from "../data";

export default function PropertyCard({ p }) {
  return (
    <Link to={`/listing/${p.id}`} className="card block transition hover:-translate-y-1 hover:shadow-lg">
      <div className="grid h-36 place-items-center rounded-lg bg-brand/10 text-2xl font-bold text-brand">{p.type}</div>
      <h3 className="mt-3 text-lg font-semibold">{p.title}</h3>
      <p className="text-sm text-stone-500">{p.area} · {p.beds} bed · {p.baths} bath · {p.status}</p>
      <p className="mt-2 font-bold text-brand">{taka(p.rent)} / month</p>
    </Link>
  );
}

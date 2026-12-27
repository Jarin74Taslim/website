import { useState } from "react";
import { useParams } from "react-router";
import { properties, taka } from "../data";
import NotFound from "../NotFound";

export default function Details() {
  const { id } = useParams(), [msg, setMsg] = useState("");
  const p = properties.find((x) => x.id === id);
  if (!p) return <NotFound />;
  return (
    <div className="card mx-auto max-w-xl space-y-3">
      <h1 className="text-3xl font-bold">{p.title}</h1>
      <p>{p.type} in {p.area} · {p.beds} bed · {p.baths} bath · {p.status}</p>
      <p className="text-2xl font-bold text-brand">{taka(p.rent)} / month</p>
      <button className="btn" disabled={p.status !== "Vacant"} onClick={() => setMsg("Demo only: booking will work once the backend is connected.")}>
        {p.status === "Vacant" ? "Request booking" : "Already rented"}
      </button>
      <p role="status">{msg}</p>
    </div>
  );
}

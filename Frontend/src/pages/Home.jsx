import { Link } from "react-router";
import PropertyCard from "../components/PropertyCard";
import { properties } from "../data";

function Home() {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-brand px-6 py-14 text-white">
        <h1 className="max-w-xl text-4xl font-bold">Find your next home, manage every rent</h1>
        <p className="mt-3 text-white/80">Flats, houses and offices with rent tracking in one place.</p>
        <Link to="/listing" className="mt-6 inline-block rounded-lg bg-accent px-5 py-3 font-semibold text-stone-900">Browse listings</Link>
      </section>
      <h2 className="text-2xl font-bold">Available now</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {properties.filter((p) => p.status === "Vacant").map((p) => <PropertyCard key={p.id} p={p} />)}
      </div>
    </div>
  );
}
export default Home;

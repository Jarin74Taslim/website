import { Link, NavLink } from "react-router";

export default function Navbar() {
  return (
    <nav className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 bg-white px-5 py-3">
      <Link to="/" className="text-xl font-bold text-brand">RentEase</Link>
      <div className="flex items-center gap-4">
        {[["/", "Home"], ["/listing", "Listing"], ["/dashboard", "Dashboard"], ["/login", "Login"]].map(([to, label]) => (
          <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => (isActive ? "font-semibold text-brand" : "")}>{label}</NavLink>
        ))}
        <Link to="/registration" className="btn">Sign up</Link>
      </div>
    </nav>
  );
}

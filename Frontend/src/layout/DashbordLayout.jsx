import { NavLink, Outlet } from "react-router";

export default function DashbordLayout() {
  return (
    <div className="flex flex-col gap-5 md:flex-row">
      <aside className="flex gap-2 md:w-44 md:flex-col">
        {[["/dashboard", "Overview"], ["/dashboard/tenants", "Tenants"], ["/dashboard/payments", "Payments"]].map(([to, label]) => (
          <NavLink key={to} to={to} end className={({ isActive }) => `rounded-lg px-3 py-2 ${isActive ? "bg-brand text-white" : "bg-white"}`}>{label}</NavLink>
        ))}
      </aside>
      <section className="min-w-0 flex-1"><Outlet /></section>
    </div>
  );
}

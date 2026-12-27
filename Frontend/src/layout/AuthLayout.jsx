import { Outlet } from "react-router";

export default function AuthLayout() {
  return <div className="mx-auto max-w-sm py-10"><div className="card"><Outlet /></div></div>;
}

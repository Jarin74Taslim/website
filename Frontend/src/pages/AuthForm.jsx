import { useState } from "react";
import { Link } from "react-router";

export default function AuthForm({ signup }) {
  const [msg, setMsg] = useState("");
  return (
    <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); setMsg("Demo only: backend is not connected yet."); }}>
      <h1 className="text-2xl font-bold">{signup ? "Create account" : "Login"}</h1>
      {signup && <input aria-label="Full name" placeholder="Full name" required />}
      <input aria-label="Email" type="email" placeholder="Email" required />
      <input aria-label="Password" type="password" placeholder="Password" minLength="6" required />
      {signup && <select aria-label="Role"><option>Tenant</option><option>Owner</option></select>}
      <button className="btn w-full">{signup ? "Sign up" : "Login"}</button>
      <p role="status" className="text-sm">{msg}</p>
      <Link className="text-brand underline" to={signup ? "/login" : "/registration"}>{signup ? "Have an account? Login" : "New here? Sign up"}</Link>
    </form>
  );
}

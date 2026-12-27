import { Outlet } from "react-router";
import Navbar from "../components/Navbar";

function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 p-5"><Outlet /></main>
      <footer className="bg-brand p-5 text-center text-sm text-white">© {new Date().getFullYear()} RentEase</footer>
    </div>
  );
}
export default MainLayout;

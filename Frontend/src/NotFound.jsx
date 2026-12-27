import { Link } from "react-router";

function NotFound() {
  return <div className="p-10 text-center"><h1 className="text-3xl font-bold">Page not found</h1><Link className="text-brand underline" to="/">Back to home</Link></div>;
}
export default NotFound;

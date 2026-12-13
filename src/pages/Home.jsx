import { Link } from "react-router";

export default function Home() {
  return (
    <div>
      <h1>Movie Catalog</h1>
      <Link to="/movies">Go to Movies</Link>
    </div>
  );
}
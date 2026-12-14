import { useNavigate, useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { getMovie } from "../api";

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: movie, isPending, isError } = useQuery({
    queryKey: ["movies", id],
    queryFn: () => getMovie(id),
  });

  if (isPending) {
    return <p>Loading...</p>;
  }

  if (isError || !movie) {
    return (
      <div>
        <p>Movie not found</p>
        <button onClick={() => navigate(-1)}>Back</button>
      </div>
    );
  }

  return (
    <div>
      <h1>{movie.title}</h1>
      <p>Year: {movie.year}</p>
      <p>Genre: {movie.genre}</p>
      <button onClick={() => navigate(-1)}>Back</button>
    </div>
  );
}
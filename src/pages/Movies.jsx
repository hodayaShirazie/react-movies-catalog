import { useState } from "react";
import { Link } from "react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createMovie, getMovies } from "../api";

export default function Movies() {
  const [title, setTitle] = useState("");
  const [year, setYear] = useState("");
  const [genre, setGenre] = useState("");
  const queryClient = useQueryClient();

  const { data: movies, isPending, isError } = useQuery({
    queryKey: ["movies"],
    queryFn: getMovies,
  });

  const { mutate, isPending: isSaving } = useMutation({
    mutationFn: createMovie,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["movies"] });
      setTitle("");
      setYear("");
      setGenre("");
    },
  });

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !year.trim() || !genre.trim()) return;
    mutate({
      title: title.trim(),
      year: Number(year),
      genre: genre.trim(),
    });
  }

  if (isPending) {
    return <p>Loading...</p>;
  }

  if (isError) {
    return <p>Error loading movies</p>;
  }

  return (
    <div>
      <h1>Movies</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="number"
          placeholder="Year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />
        <input
          type="text"
          placeholder="Genre"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
        />
        <button type="submit" disabled={isSaving}>
          {isSaving ? "Saving..." : "Add Movie"}
        </button>
      </form>

      <ul>
        {movies.map((movie) => (
          <li key={movie.id}>
            <Link to={`/movies/${movie.id}`}>{movie.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
"use client";

import { useState } from "react";

type MovieResult =
  | {
      Title: string;
      Poster: string;
      Cast: string;
      Year: string;
      Rating: string;
      Plot: string;
      aiSummary: string;
      sentiment: string;
    }
  | { error: string };

export default function Home() {
  const [imdbId, setImdbId] = useState("");
  const [result, setResult] = useState<MovieResult | null>(null);

  const fetchMovie = async () => {
    if (!imdbId.trim()) return;

    const res = await fetch("/api/movie", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ imdbId }),
    });

    const data = await res.json();
    setResult(data);
  };

  return (
    <div className="p-6 flex flex-col items-center min-h-screen bg-gradient-to-br from-gray-100 to-gray-200">
      <h1 className="text-4xl font-extrabold mb-8 text-gray-800">
        AI Movie Insight Builder
      </h1>

      <input
        type="text"
        placeholder="Enter IMDb ID (e.g., tt1375666)"
        className="border border-gray-300 p-3 rounded-lg w-80 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={imdbId}
        onChange={(e) => setImdbId(e.target.value)}
      />

      <button
        onClick={fetchMovie}
        className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg shadow-md transition duration-300"
      >
        Analyze Movie
      </button>

      {/* 🔥 NEW PREMIUM RESULT CARD */}
      {result && !("error" in result) && (
        <div className="mt-10 bg-white p-8 rounded-2xl shadow-xl w-full max-w-md text-center transition hover:scale-105 duration-300">
          
          <img
            src={result.Poster}
            alt={result.Title}
            className="w-52 mx-auto rounded-lg shadow-md mb-4"
          />

          <h2 className="text-2xl font-bold mb-2">{result.Title}</h2>

          <p className="text-gray-600 mb-1">
            <strong>Year:</strong> {result.Year}
          </p>

          <p className="text-gray-600 mb-1">
            <strong>IMDb Rating:</strong> ⭐ {result.Rating}
          </p>

          <p className="text-gray-600 mb-3">
            <strong>Cast:</strong> {result.Cast}
          </p>

          <p className="text-sm text-gray-700 mt-3">
            <strong>Plot:</strong> {result.Plot}
          </p>

          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm">
              <strong>AI Summary:</strong> {result.aiSummary}
            </p>
          </div>

          <div className="mt-4">
            <span className="font-semibold">Sentiment:</span>
            <span
              className={`ml-2 px-3 py-1 rounded-full text-white text-sm ${
                result.sentiment === "Positive"
                  ? "bg-green-500"
                  : result.sentiment === "Negative"
                  ? "bg-red-500"
                  : "bg-yellow-500"
              }`}
            >
              {result.sentiment}
            </span>
          </div>
        </div>
      )}

      {result && "error" in result && (
        <p className="text-red-500 mt-6">{result.error}</p>
      )}
    </div>
  );
}
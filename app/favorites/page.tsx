"use client";

import { useEffect, useState } from "react";

type Favorite = {
  id: number;
  role: string;
  prompt: string;
  createdAt: string;
};

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<Favorite[]>([]);

  useEffect(() => {
    const data = JSON.parse(
      localStorage.getItem("favorites") || "[]"
    );

    setFavorites(data);
  }, []);

  const deleteFavorite = (id: number) => {
    const updated = favorites.filter(
      (favorite) => favorite.id !== id
    );

    setFavorites(updated);

    localStorage.setItem(
      "favorites",
      JSON.stringify(updated)
    );
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white p-10">

      <h1 className="text-3xl font-bold mb-8">
        Mes Favoris
      </h1>

      {favorites.length === 0 ? (
        <p>Aucun favori enregistré.</p>
      ) : (
        <div className="space-y-4">
          {favorites.map((favorite) => (
            <div
              key={favorite.id}
              className="bg-gray-900 border border-gray-700 rounded p-4"
            >
              <h2 className="font-bold mb-2">
                {favorite.role}
              </h2>

              <pre className="whitespace-pre-wrap text-sm">
                {favorite.prompt}
              </pre>

              <button
                onClick={() =>
                  deleteFavorite(favorite.id)
                }
                className="mt-4 px-4 py-2 bg-red-600 rounded"
              >
                Supprimer
              </button>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
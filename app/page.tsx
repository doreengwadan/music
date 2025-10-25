"use client";
import { useEffect, useState } from "react";

export default function HomePage() {
  const [songs, setSongs] = useState<any[]>([]);

  useEffect(() => {
    const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/songs`;
    const apiKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    fetch(url, {
      headers: {
        apikey: apiKey!,
        Authorization: `Bearer ${apiKey}`,
      },
    })
      .then((res) => res.json())
      .then(setSongs)
      .catch((err) => console.error("Error fetching songs:", err));
  }, []);

  return (
    <main className="min-h-screen bg-black text-white p-6">
      <h1 className="text-4xl font-bold mb-6 text-center">🎧 Khedman Music</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {songs.map((song) => (
          <a
            key={song.id}
            href={`/play/${song.id}`}
            className="bg-gray-900 rounded-lg p-3 hover:bg-gray-800 transition"
          >
            <img
              src={song.cover_url || "/logo.png"}
              alt={song.title}
              className="w-full h-48 object-cover rounded-md"
            />
            <h2 className="mt-2 text-lg font-semibold">{song.title}</h2>
            <p className="text-gray-400 text-sm">{song.artist}</p>
          </a>
        ))}
      </div>
    </main>
  );
}
